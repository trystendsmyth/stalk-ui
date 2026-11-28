import type { RecipeConfig } from '../types'

export const resizable = {
  className: 'stalk-resizable',
  description: 'Slot recipe for react-resizable-panels resizable panel groups.',
  jsx: ['Resizable', 'ResizableRoot', 'ResizablePanel', 'ResizableHandle', /^Resizable\./],
  slots: ['root', 'panel', 'handle', 'handleGrip'],
  base: {
    root: {
      display: 'flex',
      blockSize: 'full',
      inlineSize: 'full',
      '&[data-panel-group-direction="vertical"]': { flexDirection: 'column' },
    },
    // Selectors cover react-resizable-panels v4 (data-separator, aria-orientation)
    // and v3 (data-resize-handle-state, data-panel-group-direction) installs.
    panel: {
      overflow: 'hidden',
    },
    handle: {
      position: 'relative',
      display: 'flex',
      flexShrink: 0,
      alignItems: 'center',
      justifyContent: 'center',
      inlineSize: 'px',
      bgColor: 'border.default',
      outline: 'none',
      transitionProperty: 'background-color',
      transitionDuration: 'fast',
      _hover: { bgColor: 'border.hover' },
      '&[data-separator="active"], &[data-resize-handle-state="drag"]': {
        bgColor: 'accent.solid',
      },
      _focusVisible: {
        focusRingWidth: 'base',
        focusRingColor: 'accent.subtle',
        focusRingOffsetWidth: '1',
        focusRingOffsetColor: 'bg.default',
      },
      '&[aria-orientation="horizontal"], &[data-panel-group-direction="vertical"]': {
        blockSize: 'px',
        inlineSize: 'full',
      },
    },
    handleGrip: {
      zIndex: '1',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      blockSize: '16',
      inlineSize: '12',
      rounded: 'xs',
      border: 'default',
      bgColor: 'bg.default',
      color: 'fg.muted',
      '& > svg': { h: '10', w: '10' },
      '[aria-orientation="horizontal"] &, [data-panel-group-direction="vertical"] &': {
        transform: 'rotate(90deg)',
      },
    },
  },
} satisfies RecipeConfig
