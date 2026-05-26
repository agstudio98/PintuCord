import { ApplicationConfig, provideBrowserGlobalErrorListeners, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideTranslateService, provideTranslateLoader } from '@ngx-translate/core';
import { provideTranslateHttpLoader, TranslateHttpLoader } from '@ngx-translate/http-loader';
import { 
  LucideAngularModule, 
  Sun, Moon, Globe, User, Palette, Info, HelpCircle, Send, Search, Filter, ShoppingBag, 
  CreditCard, Calendar, History, ChevronRight, ChevronLeft, Star,
  PaintBucket, Droplet, Container, ShieldCheck, Hammer, Brush, Footprints, SprayCan,
  TreePine, Home, Waves, FlaskConical, Spline, Layers, StickyNote, Box, HardHat,
  CloudFog, Zap, Pipette, Sparkles, ShieldAlert, TestTube, CloudSun, FileText,
  Gem, Shield, GlassWater, ShoppingCart, Package, X
} from 'lucide-angular';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideTranslateService({
      fallbackLang: 'es',
      loader: provideTranslateLoader(TranslateHttpLoader)
    }),
    provideTranslateHttpLoader({
      prefix: '/assets/i18n/', // Usamos la ruta absoluta servida por public
      suffix: '.json'
    }),
    importProvidersFrom(
      LucideAngularModule.pick({
        Sun, Moon, Globe, User, Palette, Info, HelpCircle, Send, Search, Filter, ShoppingBag, 
        CreditCard, Calendar, History, ChevronRight, ChevronLeft, Star,
        PaintBucket, Droplet, Container, ShieldCheck, Hammer, Brush, Footprints, SprayCan,
        TreePine, Home, Waves, FlaskConical, Spline, Layers, StickyNote, Box, HardHat,
        CloudFog, Zap, Pipette, Sparkles, ShieldAlert, TestTube, CloudSun, FileText,
        Gem, Shield, GlassWater, ShoppingCart, Package, X
      })
    )
  ]
};
