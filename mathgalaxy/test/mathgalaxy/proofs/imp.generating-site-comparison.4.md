# 拓扑生成满子景的比较引理
`imp.generating-site-comparison` · 推出 · strong 边 · 根 `../`

`def.topologically-generating` 拓扑生成集 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.sheaf` 层 + `lem.yoneda` 米田引理 + `prop.covering-sieves-filter` 覆盖筛构成滤子 + `def.sieve` 筛 + `def.natural-transformation` 自然变换 → `prop.generating-site-comparison` 拓扑生成满子景的比较引理

**延拓。** 对 $\mathcal C$ 上的层 $H$ 令
$$E(H)(X)=\operatorname{Nat}(\operatorname{Hom}_{\mathcal T}(-,X)|_{\mathcal C},H).$$
这是小集合，且 $E(H)(c)\simeq H(c)$ 由 `lem.yoneda` 给出。对覆盖 $X$ 的筛 $R$ 和其上的匹配族 $x_a\in E(H)(\operatorname{dom}a)$，逐个考虑 $b:c\to X$。筛 $(b^*R)|_{\mathcal C}$ 覆盖 $c$，故其中 $u:d\to c$ 上的 $x_{bu}\in H(d)$ 唯一粘为 $t_b\in H(c)$。限制后仍粘合相应的匹配族，唯一性给出 $H(v)t_b=t_{bv}$。这定义了 $E(H)(X)$ 的元素。若 $a\in R$，对任意 $w:c\to\operatorname{dom}a$ 有 $t_{aw}=x_{aw}=x_a(w)$，故确实延拓了 

> 续见 proofs/imp.generating-site-comparison.5.md
