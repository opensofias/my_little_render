const canvas = document.createElement ('canvas')

const ctx = canvas.getContext ('2d')

const ScreenspaceTransform = ([x, y, z]) =>
    [x / z, y / z] 

const renderDot = ([x, y]) => {}

