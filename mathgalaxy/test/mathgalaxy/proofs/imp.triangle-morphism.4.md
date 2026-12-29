# 对 Hom 长正合列应用五引理
`imp.triangle-morphism` · 推出 · strong 边 · 根 `../`

`def.distinguished-triangle` 导出三角 + `def.homotopy` 同伦 + `thm.five-lemma` 五引理 + `lem.yoneda` 米田引理 + `prop.cohomological-functor-sequence` 三角的长正合列 + `prop.triangle-rotation` 三角的旋转与延拓 → `lem.triangle-morphism` 三角态射的性质

**证明第 1 条。** 设三角 $K \xrightarrow{f} L \xrightarrow{g} M \xrightarrow{h} K[1]$ 到自身有态射 $(0, 0, w)$，于是 $g v = w g$、$h w = u[1] h$，即
$$w g = 0, \qquad h w = 0 .$$
由 `prop.triangle-rotation` 将三角旋转为 $L\xrightarrow{g}M\xrightarrow{h}K[1]\to L[1]$。按 `prop.cohomological-functor-sequence`，施以 $\operatorname{Hom}(M,-)$ 得到正合段
$$\operatorname{Hom}(M,L)\xrightarrow{g_*}\operatorname{Hom}(M,M)\xrightarrow{h_*}\operatorname{Hom}(M,K[1]).$$
由 $hw=0$ 可取 $a:M\to L$ 使 $w=ga$，于是 $w^2=(wg)a=0$。
