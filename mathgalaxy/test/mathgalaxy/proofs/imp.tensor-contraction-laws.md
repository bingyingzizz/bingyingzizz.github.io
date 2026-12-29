# 比较两组对偶基，再把一组对偶基经微分搬到像点
`imp.tensor-contraction-laws` · 推出 · strong 边 · 根 `../`

`def.tensor-contraction` 缩并 + `def.dual-basis` 对偶基 + `prop.tensor-bundle-smooth` 张量丛的换卡公式 + `def.tensor-pullback` 张量场的拉回 + `prop.differential-chain-rule` 切映射的链式法则 → `prop.tensor-contraction-laws` 缩并的良定义性与运算律

**(1)** 固定其余槽位的自变量，$T_p$ 成为余向量 $\alpha$ 与向量 $v$ 的双线性函数 $B(\alpha,v)$。设 $(e_a)$ 与 $(e'_a)$ 是 $T_pM$ 的两组基，$e'_a=\sum_bP^b{}_a\,e_b$，对偶基分别为 $(\varepsilon^a)$ 与 $(\varepsilon'^a)$。由 $\varepsilon'^a(e'_b)=\delta^a_b$ 得 $\varepsilon'^a=\sum_c(P^{-1})^a{}_c\,\varepsilon^c$。所以
$$\sum_aB(\varepsilon'^a,e'_a)=\sum_{b,c}\Bigl(\sum_aP^b{}_a(P^{-1})^a{}_c\Bigr)B(\varepsilon^c,e_b)=\sum_{b,c}\delta^b_c\,B(\varepsilon^c,e_b)=\sum_bB(\varepsilon^b,e_b).$$
结果对其余自变量仍分别线性，它的分量是 $T$ 的分量的有限和。由 

> 续见 proofs/imp.tensor-contraction-laws.2.md
