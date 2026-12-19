import DefaultTheme from 'vitepress/theme'
import type { EnhanceAppContext } from 'vitepress'
import './custom.css'
import '@star-dream051118/drawings-ui/styles/base.scss'
import ButtonBasic from './demos/ButtonBasic.vue'
import ButtonSize from './demos/ButtonSize.vue'
import ButtonActive from './demos/ButtonActive.vue'
import ButtonDisabled from './demos/ButtonDisabled.vue'
import ButtonLoading from './demos/ButtonLoading.vue'
import ButtonIcon from './demos/ButtonIcon.vue'
import ButtonCustom from './demos/ButtonCustom.vue'
import ButtonIconColor from './demos/ButtonIconColor.vue'
import ButtonBgColor from './demos/ButtonBgColor.vue'
import ButtonBgColorChange from './demos/ButtonBgColorChange.vue'
import ButtonSound from './demos/ButtonSound.vue'
import CheckboxBasic from './demos/CheckboxBasic.vue'
import CheckboxDisabled from './demos/CheckboxDisabled.vue'
import CheckboxGroup from './demos/CheckboxGroup.vue'
import SwitchBasic from './demos/SwitchBasic.vue'
import SwitchDisabled from './demos/SwitchDisabled.vue'
import SliderBasic from './demos/SliderBasic.vue'
import SliderTicks from './demos/SliderTicks.vue'
import SliderDisabled from './demos/SliderDisabled.vue'
import InputBasic from './demos/InputBasic.vue'
import TooltipBasic from './demos/TooltipBasic.vue'
import TabsBasic from './demos/TabsBasic.vue'
import TabsType from './demos/TabsType.vue'
import TabsActiveEffect from './demos/TabsActiveEffect.vue'
import TabsSize from './demos/TabsSize.vue'
import TabsWidthMode from './demos/TabsWidthMode.vue'
import TabsFill from './demos/TabsFill.vue'
import TabsDisabled from './demos/TabsDisabled.vue'
import TabsSound from './demos/TabsSound.vue'
import TabsActiveLine from './demos/TabsActiveLine.vue'
import TabStripBasic from './demos/TabStripBasic.vue'
import TabStripShowcase from './demos/TabStripShowcase.vue'
import TabStripBackground from './demos/TabStripBackground.vue'
import TabStripGroupBasic from './demos/TabStripGroupBasic.vue'
import TabStripFooter from './demos/TabStripFooter.vue'
import TabStripDisabled from './demos/TabStripDisabled.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }: EnhanceAppContext) {
    app.component('button-demos-basic', ButtonBasic)
    app.component('button-demos-size', ButtonSize)
    app.component('button-demos-active', ButtonActive)
    app.component('button-demos-disabled', ButtonDisabled)
    app.component('button-demos-loading', ButtonLoading)
    app.component('button-demos-icon', ButtonIcon)
    app.component('button-demos-icon-color', ButtonIconColor)
    app.component('button-demos-custom', ButtonCustom)
    app.component('button-demos-bg-color', ButtonBgColor)
    app.component('button-demos-bg-color-change', ButtonBgColorChange)
    app.component('button-demos-sound', ButtonSound)
    app.component('checkbox-demos-basic', CheckboxBasic)
    app.component('checkbox-demos-disabled', CheckboxDisabled)
    app.component('checkbox-demos-group', CheckboxGroup)
    app.component('switch-demos-basic', SwitchBasic)
    app.component('switch-demos-disabled', SwitchDisabled)
    app.component('slider-demos-basic', SliderBasic)
    app.component('slider-demos-ticks', SliderTicks)
    app.component('slider-demos-disabled', SliderDisabled)
    app.component('input-demos-basic', InputBasic)
    app.component('tooltip-demos-basic', TooltipBasic)
    app.component('tabs-demos-basic', TabsBasic)
    app.component('tabs-demos-type', TabsType)
    app.component('tabs-demos-active-effect', TabsActiveEffect)
    app.component('tabs-demos-size', TabsSize)
    app.component('tabs-demos-width-mode', TabsWidthMode)
    app.component('tabs-demos-fill', TabsFill)
    app.component('tabs-demos-disabled', TabsDisabled)
    app.component('tabs-demos-sound', TabsSound)
    app.component('tabs-demos-active-line', TabsActiveLine)
    app.component('tab-strip-demos-basic', TabStripBasic)
    app.component('tab-strip-demos-showcase', TabStripShowcase)
    app.component('tab-strip-demos-background', TabStripBackground)
    app.component('tab-strip-demos-group', TabStripGroupBasic)
    app.component('tab-strip-demos-footer', TabStripFooter)
    app.component('tab-strip-demos-disabled', TabStripDisabled)
  },
}
