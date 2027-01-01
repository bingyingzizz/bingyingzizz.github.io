# 切片范畴　`def.slice-category`　·　说明
根 `../`

取米田嵌入 $h:\mathcal C\to\widehat{\mathcal C}$，将 $T$ 看作从单对象终范畴出发的函子。由 `prop.slice-cartesian`，米田双射将截面 $s\in T(X)$ 与自然变换 $\alpha:h_X\to T$ 对应；态射条件 $T(f)(s')=s$ 恰是 $\alpha=\alpha'\circ h_f$。恒等与复合保留底箭头，所以 $\mathcal C/T\cong(h\downarrow T)$，即 `def.comma-category` 的特例。若 $T=h_X$，截面就是箭头 $Y\to X$，得到 `def.object-slice-category`：$\mathcal C/h_X\cong\mathcal C/X$。一般 $T$ 未必可表示；这里对象的底仍属于 $\mathcal C$，而通常的预层范畴切片 $\widehat{\mathcal C}/T$ 中允许任意预层作定义域。
