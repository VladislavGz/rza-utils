export type TTooltipPlacment = 'top' | 'bottom' | 'left' | 'right' | 'auto';

export type TTooltipOptions = {
    content?: string;
    placement?: TTooltipPlacment;
}

export type TTooltipSettings = {
    showDelay: number;
    hideDelay: number;
    offset: number;
}

export type TTooltipTriggerInfo = {
    top: number;
    left: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
    preferredPlacement: TTooltipPlacment;
    offset: number;
}

export type TTooltipData = {
    id: string;
    content?: string;
    visible: boolean;
    trigger: TTooltipTriggerInfo | null;
}