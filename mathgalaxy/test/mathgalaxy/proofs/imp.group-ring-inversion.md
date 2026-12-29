# 取逆反转乘法次序
`imp.group-ring-inversion` · 推出 · strong 边 · 根 `../`

`def.group-ring` 群环 + `def.opposite-ring` 反环 → `prop.group-ring-inversion` 群环取逆与反环

记线性延拓为 $\iota$。在基元素上 $\iota(gh)=h^{-1}g^{-1}=\iota(h)\iota(g)$，由于乘法双线性，等式延拓到任意群环元素。又 $\iota(e)=e$，$\iota^2$ 在基上是恒等，故它给出到反环的同构。

对左模令 $m\cdot a=\iota(a)m$。则 $(m\cdot a)\cdot b=\iota(b)\iota(a)m=\iota(ab)m=m\cdot(ab)$，单位元仍作用为恒等。再取逆便恢复原左作用。
