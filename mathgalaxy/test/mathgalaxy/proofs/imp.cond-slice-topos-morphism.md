# 切片凝聚态拓扑斯到开集层的几何态射
`imp.cond-slice-topos-morphism` · 推出 · strong 边 · 根 `../`

`def.topos-morphism` 拓扑斯的态射 + `def.condensed-set` 凝聚态集 + `prop.slice-topos` 切片拓扑斯 + `thm.sheafification` 层化 + `prop.filtered-exact` 滤过余极限正合 + `lem.yoneda` 米田引理 + `prop.hom-presheaf-sheaf` Hom 预层是层 + `thm.density` 稠密性定理 → `prop.cond-slice-topos-morphism` Cond/X 到开集拓扑斯的态射

由 `def.condensed-set` 与 `prop.slice-topos` 的切片等价，$\mathrm{Cond}/X$ 是景 $\mathrm{CHaus}/X$（对象为连续映射 $g:S\to X$）上的层范畴。

**顺像是层。** 由 `prop.hom-presheaf-sheaf`，$U\mapsto\operatorname{Hom}_{/X}(\underline{U},Y)$ 是 $X$ 上的层。后复合使它对 $Y$ 成为函子。

**逆像。** 在 $\mathrm{CHaus}/X$ 上定义预层
$$P F(g)=\varinjlim_{U\supseteq g(S)}F(U)\qquad(g:S\to X),$$
余极限跑遍含 $g(S)$ 的开集（按反向包含定向）。令 $c^*F=a(PF)$，由 `thm.sheafification` 取层化 $a$。

> 续见 proofs/imp.cond-slice-topos-morphism.2.md
