export interface TitleProps{
    className?:string;
    title:string;
}
export interface Image{
    source:string;
    source_alternative?:string;
    alternative:string;
}
export interface CardProps{
    className?:string;
    image:Image;
    title:string;
    price?:string;
    day?:string;
    time?:string;
    description:string;
    show?:boolean;
}
export interface CardInfoProps{
    className?:string;
    image:Image;
    info?:string;
}
export interface InfoSectionProps{
    info:string;
    title:string;
    description:string;
}
export interface NumberSectionProps{
    count:number;
    description:string;
}
export interface OfferSectionProps{
    title:string;
    description:string;
}
export interface CardCustomerProps{
    image:Image;
    name:string;
    description:string;
}
export interface CardFeaturesProps{
    image:Image;
    description:string;
}
export interface LinkProp{
    url?:string;
    text?:string;
}
export interface Links{
    items:Array<LinkProp>;
}
export interface SelectProp{
    value:string;
    option:string;
}
export interface SelectProps{
    className?:string;
    options:Array<SelectProp>;
    image?:Image;
}
export interface NavBarProps{
    image:Image;
    items:LinkProp[];
    options:SelectProp[];
    btn_login:string;
    btn_signup:string;
}
export interface ButtonProp{
    content:string;
    onClick?: () => void;
}
export interface HeroProps{
    className?:string;
    title:string;
    description:string;
    show:boolean;
}
export interface ButtonProps{
    image:Image;
    onClick?: () => void;
    disabled?: boolean;
}
export interface CardPackagesProps{
    image:Image;
    title:string;
    price:string;
    packages:CardInfoProps[];
}
export interface FooterProps{
    image:Image;
    footerItems:FooterLinksProps[];
    description:string;
}
export interface LinkFooter{
    link?:LinkProp;
    image?:Image;
}
export interface FooterLinksProps{
    title:string;
    items:Array<LinkFooter>;
}
export interface Input{
    label:string;
    type:string;
    placeholder?:string;
}
export interface FormProps{
    className:string;
    inputs:Array<Input>;
    submit:string;
    description?:string;
    link?:LinkProp
}
export interface ModalProps{
    title:string;
    type:string;
    onClose: () => void;
}
export interface ArrowsTitleProps{
    title:string;
    onPrev: () => void;
    onNext: () => void;
    disablePrev: boolean
    disableNext: boolean
}
export interface SliderProps<T> {
    items: T[]
    renderItem: (item: T, index: number) => React.ReactNode
    cardsPerViewMobile?: number
    cardsPerViewDesktop?: number
}
export interface SliderHandle {
    next: () => void
    prev: () => void
}
export interface SectionCommonProps{
    className?:string;
    image:Image;
    info:string;
    title:string;
    description:string;
}