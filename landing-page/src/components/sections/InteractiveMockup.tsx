import React, { Component, ReactNode } from 'react';
import { LanguageContext } from '../../context/LanguageContext';
import { Laptop, Smartphone, Sparkles, ShieldCheck, Loader2 } from 'lucide-react';

export interface RestaurantTemplate {
  id: 'sangosushi' | 'nomnomtea' | 'atlchicken';
  nameVi: string;
  nameEn: string;
  categoryVi: string;
  categoryEn: string;
  url: string;
  previewSlug: string;
}

export const RESTAURANT_TEMPLATES: RestaurantTemplate[] = [
  {
    id: 'sangosushi',
    nameVi: 'Sango Sushi',
    nameEn: 'Sango Sushi',
    categoryVi: 'Ẩm Thực Nhật & Sushi Bar',
    categoryEn: 'Japanese & Sushi Bar',
    url: 'https://sangosushica.com/',
    previewSlug: 'sangosushica.com',
  },
  {
    id: 'nomnomtea',
    nameVi: 'Nom Nom Tea & Bites',
    nameEn: 'Nom Nom Tea & Bites',
    categoryVi: 'Trà Sữa & Đồ Ăn Vặt',
    categoryEn: 'Boba Tea & Street Bites',
    url: 'https://nomnomteabites.com/',
    previewSlug: 'nomnomteabites.com',
  },
  {
    id: 'atlchicken',
    nameVi: 'ATL Chicken House',
    nameEn: 'ATL Chicken House',
    categoryVi: 'Gà Rán & Đồ Ăn Nhanh',
    categoryEn: 'Crispy Chicken & Fast Casual',
    url: 'https://atlchickenhouse.com/',
    previewSlug: 'atlchickenhouse.com',
  },
];

interface InteractiveMockupState {
  activeId: RestaurantTemplate['id'];
  viewMode: 'desktop' | 'mobile';
  isLoading: boolean;
}

export class InteractiveMockup extends Component<{}, InteractiveMockupState> {
  static contextType = LanguageContext;
  declare context: React.ContextType<typeof LanguageContext>;

  state: InteractiveMockupState = {
    activeId: 'sangosushi',
    viewMode: 'desktop',
    isLoading: true,
  };

  private handleSelectTemplate = (id: RestaurantTemplate['id']): void => {
    if (id === this.state.activeId) return;
    this.setState({ activeId: id, isLoading: true });
  };

  private handleIframeLoaded = (): void => {
    this.setState({ isLoading: false });
  };

  render(): ReactNode {
    const { language, t } = this.context;
    const { activeId, viewMode, isLoading } = this.state;
    const currentTemplate =
      RESTAURANT_TEMPLATES.find((t) => t.id === activeId) || RESTAURANT_TEMPLATES[0];

    const getPromptText = () => {
      switch (activeId) {
        case 'sangosushi':
          return t.hero.promptSushiText;
        case 'nomnomtea':
          return t.hero.promptTeaText;
        case 'atlchicken':
          return t.hero.promptChickenText;
        default:
          return t.hero.promptSushiText;
      }
    };

    return (
      <div className="w-full max-w-5xl mx-auto">
        {/* Prompt Selector Bar */}
        <div className="mb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-white/95 backdrop-blur-md border border-[#E8E6DF] rounded-xl shadow-soft">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-xs font-mono text-[#6B6960] mr-1 shrink-0 flex items-center gap-1 select-none">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>{language === 'vi' ? 'Nhà hàng mẫu:' : 'Sample Concepts:'}</span>
            </span>
            {RESTAURANT_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.id}
                type="button"
                onClick={() => this.handleSelectTemplate(tmpl.id)}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-medium transition-all cursor-pointer shrink-0 ${
                  activeId === tmpl.id
                    ? 'bg-[#141413] text-[#FAF9F5] shadow-xs'
                    : 'text-[#6B6960] hover:text-[#141413] bg-[#F5F4EE] hover:bg-[#EAE8DE]'
                }`}
              >
                {language === 'vi' ? tmpl.nameVi : tmpl.nameEn}
                <span className="ml-1.5 opacity-60 text-[10px] hidden md:inline">
                  ({language === 'vi' ? tmpl.categoryVi : tmpl.categoryEn})
                </span>
              </button>
            ))}
          </div>

          {/* View Mode Switcher: Desktop / Mobile */}
          <div className="flex items-center gap-1 bg-[#F5F4EE] p-1 rounded-lg border border-[#E8E6DF] shrink-0 self-end sm:self-auto select-none">
            <button
              type="button"
              onClick={() => this.setState({ viewMode: 'desktop' })}
              title={language === 'vi' ? 'Xem trên Máy tính' : 'Desktop view'}
              className={`p-1.5 rounded transition-all cursor-pointer ${
                viewMode === 'desktop'
                  ? 'bg-white text-[#141413] shadow-2xs'
                  : 'text-[#6B6960] hover:text-[#141413]'
              }`}
            >
              <Laptop className="w-4 h-4 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={() => this.setState({ viewMode: 'mobile' })}
              title={language === 'vi' ? 'Xem trên Điện thoại' : 'Mobile view'}
              className={`p-1.5 rounded transition-all cursor-pointer ${
                viewMode === 'mobile'
                  ? 'bg-white text-[#141413] shadow-2xs'
                  : 'text-[#6B6960] hover:text-[#141413]'
              }`}
            >
              <Smartphone className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Skipli Canvas Workspace Browser Frame */}
        <div className="relative rounded-2xl border border-[#DCD9CF] bg-white shadow-window overflow-hidden transition-all duration-300">
          {/* Browser Top Window Bar */}
          <div className="h-10 px-4 bg-[#F2F0E8] border-b border-[#E8E6DF] flex items-center justify-between text-xs select-none">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E0DED7] border border-[#CCC9BE]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E0DED7] border border-[#CCC9BE]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E0DED7] border border-[#CCC9BE]" />
            </div>

            {/* Browser Address Bar */}
            <div className="flex items-center gap-2 px-3 py-1 bg-white border border-[#E0DED7] rounded-md text-[11px] font-mono text-[#6B6960] max-w-sm w-full mx-4 truncate shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span className="truncate">
                https://preview.skipli-canvas.app/{currentTemplate.previewSlug}
              </span>
            </div>

            {/* Static Preview Badge */}
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-[#6B6960]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'vi' ? 'Bản xem trước tĩnh' : 'Static Preview Mode'}</span>
            </div>
          </div>

          {/* Viewport Frame */}
          <div
            className={`mx-auto transition-all duration-300 bg-neutral-100 flex justify-center items-center ${
              viewMode === 'mobile' ? 'py-7 px-4' : 'p-0'
            }`}
          >
            {/* Viewport Container */}
            <div
              className={`relative overflow-hidden transition-all duration-300 bg-white shadow-sm ${
                viewMode === 'mobile'
                  ? 'w-[375px] h-[640px] rounded-[36px] border-[8px] border-[#1C1C1A] shadow-2xl'
                  : 'w-full h-[620px]'
              }`}
            >
              {/* Optional Mobile Speaker & Camera Notch */}
              {viewMode === 'mobile' && (
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#1C1C1A] rounded-full z-20 pointer-events-none flex items-center justify-center">
                  <div className="w-10 h-1 bg-neutral-700 rounded-full" />
                </div>
              )}

              {/* Loading Indicator Overlay */}
              {isLoading && (
                <div className="absolute inset-0 z-10 bg-white/90 backdrop-blur-xs flex flex-col items-center justify-center gap-2.5 text-xs text-[#6B6960] font-mono">
                  <Loader2 className="w-5 h-5 animate-spin text-[#141413]" />
                  <span>
                    {language === 'vi' ? 'Đang tải bản xem trước...' : 'Loading template preview...'}
                  </span>
                </div>
              )}

              {/* Sandboxed Live Iframe */}
              <iframe
                key={`${currentTemplate.id}-${viewMode}`}
                src={currentTemplate.url}
                title={currentTemplate.nameEn}
                onLoad={this.handleIframeLoaded}
                sandbox="allow-scripts allow-same-origin"
                className="w-full h-full border-0 select-none bg-white"
              />

              {/* Floating Notice Pill for Static Experience */}
              <div className="absolute bottom-3 right-3 z-20 pointer-events-none hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#141413]/85 text-white text-[10px] font-mono shadow-md backdrop-blur-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>
                  {language === 'vi'
                    ? 'Bản xem trước • Cuộn để xem thực đơn'
                    : 'Preview mode • Scroll to explore'}
                </span>
              </div>
            </div>
          </div>

          {/* Canvas Bottom Info Bar */}
          <div className="p-3.5 bg-white border-t border-[#E8E6DF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] font-mono text-[#6B6960] select-none">
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Canvas Sync: 100% Responsive Restaurant Website</span>
            </div>
            <div className="text-[10px] text-[#8C8A81] truncate max-w-xl text-left sm:text-right">
              Prompt: "{getPromptText()}"
            </div>
          </div>
        </div>
      </div>
    );
  }
}
