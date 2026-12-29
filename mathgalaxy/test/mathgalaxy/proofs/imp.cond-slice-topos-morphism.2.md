# 切片凝聚态拓扑斯到开集层的几何态射
`imp.cond-slice-topos-morphism` · 推出 · strong 边 · 根 `../`

`def.topos-morphism` 拓扑斯的态射 + `def.condensed-set` 凝聚态集 + `prop.slice-topos` 切片拓扑斯 + `thm.sheafification` 层化 + `prop.filtered-exact` 滤过余极限正合 + `lem.yoneda` 米田引理 + `prop.hom-presheaf-sheaf` Hom 预层是层 + `thm.density` 稠密性定理 → `prop.cond-slice-topos-morphism` Cond/X 到开集拓扑斯的态射

**伴随。** 对层 $Y$，$\operatorname{Hom}(c^*F,Y)=\operatorname{Hom}(PF,Y)$。预层态射 $\alpha:PF\to Y$ 与层态射 $\beta:F\to c_*Y$ 一一对应：$\beta_U(s)$ 是由诸 $\alpha_g[s]$（$g:S\to U$）组成的元素
$$\beta_U(s)\in\operatorname{Hom}_{/X}(\underline{U},Y)=\varprojlim_{g:S\to U}Y(g),$$
反过来 $\alpha_g[U,s]=\beta_U(s)_g$。两个方向由自然性良定义且互逆。故 $c^*\dashv c_*$。由 `lem.yoneda`，对可表示层有 $\operatorname{Hom}(c^*h_U,Y)=\operatorname{Hom}_{/X}(\underline{U},Y)$，即 

> 续见 proofs/imp.cond-slice-topos-morphism.3.md
