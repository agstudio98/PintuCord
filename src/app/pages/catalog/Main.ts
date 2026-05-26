import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

interface Product {
  key: string;
  price: string;
  icon: string;
  cat: string;
  new?: boolean;
  tags: string[];
}

@Component({
  selector: 'app-catalog-main',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule],
  template: `
    <div class="space-y-12">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div *ngFor="let product of paginatedProducts" class="group bg-white/5 backdrop-blur-sm border border-pink-500/10 rounded-[40px] overflow-hidden hover:shadow-[0_20px_50px_rgba(236,72,153,0.15)] transition-all duration-500 hover:-translate-y-2">
           <div class="aspect-square relative flex items-center justify-center bg-gradient-to-br from-pink-500/5 to-transparent group-hover:from-pink-500/10 transition-all">
             <lucide-icon [name]="product.icon" class="w-24 h-24 text-pink-500/30 group-hover:text-pink-500 group-hover:drop-shadow-[0_0_15px_rgba(236,72,153,0.5)] transition-all duration-500 group-hover:scale-110"></lucide-icon>
             <div *ngIf="product.new" class="absolute top-6 right-6 bg-pink-600 text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg animate-pulse">New</div>
           </div>
           <div class="p-8">
              <h3 class="text-lg font-bold uppercase tracking-tight mb-2 h-14 line-clamp-2 leading-tight">
                {{ 'CATALOG.' + product.key + '_NAME' | translate }}
              </h3>
              <p class="text-[10px] opacity-40 mb-6 uppercase tracking-[0.2em] font-bold">
                {{ 'CATALOG.' + product.key + '_SUB' | translate }}
              </p>
              <div class="flex justify-between items-center pt-4 border-t border-pink-500/10">
                 <div class="flex flex-col">
                    <span class="text-[10px] opacity-40 uppercase font-bold tracking-widest">{{ 'CATALOG.ITEM_SIZE' | translate }}</span>
                    <span class="text-2xl font-bold text-pink-600">$ {{ product.price }}</span>
                 </div>
                 <button (click)="openConfirm(product)" class="w-12 h-12 rounded-2xl bg-pink-500/10 text-pink-500 flex items-center justify-center hover:bg-pink-500 hover:text-white transition-all shadow-inner">
                    <lucide-icon name="shopping-bag" class="w-5 h-5"></lucide-icon>
                 </button>
              </div>
           </div>
        </div>
      </div>

      <!-- No Results -->
      <div *ngIf="filteredProducts.length === 0" class="py-32 text-center animate-fade-in">
         <div class="relative inline-block mb-8">
            <lucide-icon name="search" class="w-20 h-20 opacity-5 mx-auto"></lucide-icon>
            <lucide-icon name="x" class="w-8 h-8 text-pink-500 absolute top-0 right-0 animate-bounce"></lucide-icon>
         </div>
         <p class="text-xl opacity-80 uppercase tracking-[0.3em] font-bold max-w-md mx-auto">
            {{ 'CATALOG.NO_RESULTS' | translate }}
         </p>
      </div>

      <!-- Real Pagination -->
      <div *ngIf="filteredProducts.length > itemsPerPage" class="flex justify-center items-center gap-4 pt-16">
        <button 
          (click)="prevPage()" 
          [disabled]="currentPage === 1"
          [class.opacity-40]="currentPage === 1"
          class="w-12 h-12 rounded-2xl border border-pink-500/10 flex items-center justify-center hover:bg-pink-500/10 transition-all group">
           <lucide-icon name="chevron-left" class="w-5 h-5 group-hover:scale-125 transition-all"></lucide-icon>
        </button>
        
        <div class="flex gap-2">
           <button 
            *ngFor="let page of pages" 
            (click)="setPage(page)"
            [class.bg-pink-600]="currentPage === page"
            [class.text-white]="currentPage === page"
            [class.shadow-lg]="currentPage === page"
            [class.shadow-pink-500/20]="currentPage === page"
            [class.border-pink-600]="currentPage === page"
            class="w-12 h-12 rounded-2xl border border-pink-500/10 font-bold hover:bg-pink-500/5 transition-all">
            {{ page }}
           </button>
        </div>

        <button 
          (click)="nextPage()" 
          [disabled]="currentPage === totalPages"
          [class.opacity-40]="currentPage === totalPages"
          class="w-12 h-12 rounded-2xl border border-pink-500/10 flex items-center justify-center hover:bg-pink-500/10 transition-all group">
           <lucide-icon name="chevron-right" class="w-5 h-5 text-pink-500 group-hover:scale-125 transition-all"></lucide-icon>
        </button>
      </div>

      <!-- REDESIGNED Confirmation Modal -->
      <div *ngIf="showModal" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md animate-fade-in">
         <div class="bg-white dark:bg-zinc-900 border border-white/20 p-1 rounded-[40px] max-w-lg w-full shadow-2xl overflow-hidden relative">
            <div class="absolute -top-24 -right-24 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl"></div>
            <div class="absolute -bottom-24 -left-24 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl"></div>

            <div class="relative bg-white dark:bg-zinc-900 rounded-[38px] p-8 md:p-12 space-y-8">
                <div class="flex justify-between items-start">
                    <div class="w-16 h-16 bg-gradient-to-tr from-pink-500 to-rose-400 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-500/30">
                        <lucide-icon name="shopping-cart" class="w-8 h-8 text-white"></lucide-icon>
                    </div>
                    <button (click)="showModal = false" class="w-10 h-10 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 flex items-center justify-center transition-all">
                        <lucide-icon name="x" class="w-5 h-5 opacity-40"></lucide-icon>
                    </button>
                </div>

                <div class="space-y-4">
                    <h2 class="text-4xl font-black uppercase italic tracking-tighter text-zinc-900 dark:text-white leading-none">
                        {{ 'CATALOG.ORDER_CONFIRM' | translate }}
                    </h2>
                    <div class="h-1 w-20 bg-pink-500 rounded-full"></div>
                </div>

                <div class="p-6 bg-zinc-50 dark:bg-zinc-800/50 rounded-3xl border border-zinc-100 dark:border-zinc-800 flex gap-6 items-center">
                    <div class="w-20 h-20 bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center shadow-sm border border-zinc-100 dark:border-zinc-700">
                        <lucide-icon [name]="selectedProduct?.icon || 'package'" class="w-10 h-10 text-pink-500"></lucide-icon>
                    </div>
                    <div class="flex-1">
                        <p class="text-[10px] uppercase font-bold tracking-[0.2em] text-pink-500 mb-1">Producto seleccionado</p>
                        <h3 class="text-xl font-bold text-zinc-900 dark:text-white leading-tight">
                            {{ 'CATALOG.' + selectedProduct?.key + '_NAME' | translate }}
                        </h3>
                        <p class="text-2xl font-black text-pink-600 mt-1">$ {{ selectedProduct?.price }}</p>
                    </div>
                </div>

                <p class="text-sm opacity-60 leading-relaxed">
                    {{ 'CATALOG.ORDER_QUESTION' | translate }} Esta acción enviará una solicitud de pedido a nuestro sistema y un asesor se pondrá en contacto para coordinar la entrega.
                </p>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    <button (click)="showModal = false" class="py-5 px-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 uppercase text-[11px] font-black tracking-widest hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all order-2 sm:order-1">
                        {{ 'CATALOG.CANCEL' | translate }}
                    </button>
                    <button (click)="confirm()" class="py-5 px-8 rounded-2xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 uppercase text-[11px] font-black tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-zinc-900/20 dark:shadow-white/10 order-1 sm:order-2">
                        {{ 'CATALOG.CONFIRM' | translate }}
                    </button>
                </div>
            </div>
         </div>
      </div>
    </div>
  `
})
export class CatalogMainComponent implements OnChanges {
  @Input() query = '';
  @Input() category = 'ALL';

  productList: Product[] = [
    { key: 'P1', price: '24.500', icon: 'paint-bucket', cat: 'PAINTS', new: true, tags: ['pintura', 'latex', 'interior', 'pared', 'mate', 'lavable', 'blanco', 'paint'] },
    { key: 'P2', price: '18.900', icon: 'droplet', cat: 'PAINTS', tags: ['esmalte', 'agua', 'satinado', 'brillo', 'madera', 'metal', 'sin olor', 'pintura'] },
    { key: 'P3', price: '21.200', icon: 'container', cat: 'ACCESSORIES', tags: ['barniz', 'marino', 'madera', 'exterior', 'uv', 'sol', 'proteccion', 'acabado'] },
    { key: 'P4', price: '32.400', icon: 'shield-check', cat: 'EXTERIOR', tags: ['membrana', 'techo', 'agua', 'humedad', 'impermeabilizante', 'elástico', 'aislante'] },
    { key: 'P5', price: '15.600', icon: 'hammer', cat: 'INTERIOR', tags: ['fondo', 'antioxido', 'hierro', 'metal', 'proteccion', 'base', 'madera'] },
    { key: 'P6', price: '28.700', icon: 'brush', cat: 'INTERIOR', tags: ['cielorraso', 'techo', 'antihongo', 'blanco', 'maxima', 'pintura'] },
    { key: 'P7', price: '19.800', icon: 'palette', cat: 'PAINTS', tags: ['esmalte', 'sintetico', 'brillante', 'brillo', 'color', 'pintura'] },
    { key: 'P8', price: '45.000', icon: 'footprints', cat: 'INTERIOR', tags: ['piso', 'deportivo', 'cancha', 'alto transito', 'antideslizante', 'pintura'] },
    { key: 'P9', price: '12.300', icon: 'spray-can', cat: 'PAINTS', new: true, tags: ['fijador', 'sellador', 'concentrado', 'preparacion', 'pared', 'base'] },
    { key: 'P10', price: '23.400', icon: 'tree-pine', cat: 'INTERIOR', tags: ['impregnante', 'madera', 'cetol', 'protector', 'insecticida', 'barniz'] },
    { key: 'P11', price: '38.900', icon: 'home', cat: 'EXTERIOR', tags: ['latex', 'exterior', 'frente', 'fachada', 'clima', 'resistencia', 'pintura'] },
    { key: 'P12', price: '29.500', icon: 'waves', cat: 'EXTERIOR', tags: ['pileta', 'piscina', 'azul', 'caucho', 'clorado', 'agua', 'pintura'] },
    { key: 'P13', price: '8.400', icon: 'flask-conical', cat: 'ACCESSORIES', tags: ['aguarras', 'diluyente', 'thinner', 'limpieza', 'pincel', 'solvente'] },
    { key: 'P14', price: '5.200', icon: 'spline', cat: 'TOOLS', tags: ['espatula', 'acero', 'mango', 'nivelar', 'enduido', 'yeso', 'herramienta'] },
    { key: 'P15', price: '2.500', icon: 'layers', cat: 'ACCESSORIES', tags: ['lija', 'papel', 'grano', 'pulir', 'terminacion', 'madera', 'lijar'] },
    { key: 'P16', price: '4.100', icon: 'sticky-note', cat: 'ACCESSORIES', tags: ['cinta', 'masking', 'papel', 'enmascarar', 'oro', 'pintor', 'adhesivo'] },
    { key: 'P17', price: '7.800', icon: 'box', cat: 'TOOLS', tags: ['bandeja', 'cubeta', 'rodillo', 'pintura', 'carga', 'herramienta'] },
    { key: 'P18', price: '12.900', icon: 'hard-hat', cat: 'TOOLS', new: true, tags: ['kit', 'seguridad', 'proteccion', 'barbijo', 'gafas', 'guantes', 'pintor'] },
    { key: 'P19', price: '14.200', icon: 'cloud-fog', cat: 'INTERIOR', tags: ['enduido', 'plastico', 'pared', 'grieta', 'agujero', 'masilla', 'nivelar'] },
    { key: 'P20', price: '55.000', icon: 'zap', cat: 'EXTERIOR', tags: ['epoxi', 'quimico', 'resistencia', 'industria', 'tanque', 'especial'] },
    { key: 'P21', price: '3.800', icon: 'pipette', cat: 'PAINTS', tags: ['tinta', 'universal', 'colorante', 'entrenador', 'tono', 'color'] },
    { key: 'P22', price: '16.500', icon: 'sparkles', cat: 'INTERIOR', tags: ['tiza', 'chalky', 'vintage', 'mueble', 'decoracion', 'pintura'] },
    { key: 'P23', price: '19.400', icon: 'shield-alert', cat: 'EXTERIOR', tags: ['convertidor', 'oxido', '3 en 1', 'hierro', 'metal', 'fondo'] },
    { key: 'P24', price: '11.200', icon: 'test-tube', cat: 'ACCESSORIES', tags: ['removedor', 'gel', 'limpiar', 'sacar pintura', 'barniz', 'quitar'] },
    { key: 'P25', price: '6.500', icon: 'brush', cat: 'TOOLS', tags: ['rodillo', 'antigota', 'microfibra', 'pintar', 'techo', 'herramienta'] },
    { key: 'P26', price: '3.200', icon: 'brush', cat: 'TOOLS', tags: ['pincel', 'cerda', 'blanca', 'terminacion', 'suave', 'herramienta'] },
    { key: 'P27', price: '2.100', icon: 'sticky-note', cat: 'ACCESSORIES', tags: ['cinta', 'crepe', 'papel', 'pintor', 'obra', 'adhesivo'] },
    { key: 'P28', price: '15.900', icon: 'cloud-sun', cat: 'EXTERIOR', tags: ['enduido', 'exterior', 'frente', 'humedad', 'pared', 'plastico'] },
    { key: 'P29', price: '9.800', icon: 'file-text', cat: 'INTERIOR', tags: ['masilla', 'yeso', 'placa', 'junta', 'construccion', 'nivelar'] },
    { key: 'P30', price: '22.600', icon: 'box', cat: 'EXTERIOR', tags: ['hidrolaca', 'ladrillo', 'impermeable', 'natural', 'brillo', 'protector'] },
    { key: 'P31', price: '25.400', icon: 'gem', cat: 'EXTERIOR', tags: ['barniz', 'piedra', 'protector', 'musgo', 'exterior', 'acabado'] },
    { key: 'P32', price: '18.200', icon: 'shield', cat: 'EXTERIOR', tags: ['membrana', 'autoadhesiva', 'aluminio', 'gotera', 'techo', 'reparacion'] },
    { key: 'P33', price: '10.500', icon: 'flask-conical', cat: 'ACCESSORIES', tags: ['diluyente', 'poliuretano', 'laca', 'brillo', 'solvente', 'limpieza'] },
    { key: 'P34', price: '14.300', icon: 'shield-check', cat: 'INTERIOR', tags: ['laca', 'metal', 'brillo', 'transparente', 'oxido', 'proteccion'] },
    { key: 'P35', price: '12.800', icon: 'palette', cat: 'INTERIOR', tags: ['esmalte', 'vitro', 'vidrio', 'decorativo', 'brillante', 'pintura'] },
    { key: 'P36', price: '8.900', icon: 'sticky-note', cat: 'ACCESSORIES', tags: ['sellador', 'poliuretano', 'grieta', 'junta', 'elastico', 'pegamento'] },
    { key: 'P37', price: '7.400', icon: 'brush', cat: 'TOOLS', tags: ['rodillo', 'epoxi', 'piso', 'resistencia', 'solvente', 'herramienta'] },
    { key: 'P38', price: '4.600', icon: 'brush', cat: 'TOOLS', tags: ['pincel', 'angular', 'recorte', 'borde', 'esquina', 'herramienta'] },
    { key: 'P39', price: '26.800', icon: 'paint-bucket', cat: 'INTERIOR', tags: ['latex', 'satinado', 'lavable', 'brillo', 'seda', 'pintura'] },
    { key: 'P40', price: '34.500', icon: 'home', cat: 'EXTERIOR', tags: ['impermeabilizante', 'teja', 'techo', 'rojo', 'proteccion', 'pintura'] }
  ];

  filteredProducts: Product[] = [];
  paginatedProducts: Product[] = [];
  showModal = false;
  selectedProduct: Product | null = null;

  currentPage = 1;
  itemsPerPage = 8;
  totalPages = 1;
  pages: number[] = [];

  constructor(private translate: TranslateService) {
    this.filter();
  }

  ngOnChanges(changes: SimpleChanges) {
    this.currentPage = 1;
    this.filter();
  }

  filter() {
    const q = this.query.toLowerCase().trim();
    this.filteredProducts = this.productList.filter(p => {
      const matchCat = this.category === 'ALL' || p.cat === this.category;
      
      const matchQuery = q === '' || 
                         p.key.toLowerCase().includes(q) ||
                         p.cat.toLowerCase().includes(q) ||
                         p.tags.some(tag => tag.toLowerCase().includes(q));
      
      return matchCat && matchQuery;
    });

    this.calculatePagination();
  }

  calculatePagination() {
    this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    this.updatePaginatedProducts();
  }

  updatePaginatedProducts() {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedProducts = this.filteredProducts.slice(start, end);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  setPage(page: number) {
    this.currentPage = page;
    this.updatePaginatedProducts();
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.setPage(this.currentPage + 1);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.setPage(this.currentPage - 1);
    }
  }

  openConfirm(product: Product) {
    this.selectedProduct = product;
    this.showModal = true;
  }

  confirm() {
    const msg = this.translate.instant('CATALOG.SUCCESS');
    alert(msg);
    this.showModal = false;
  }
}
