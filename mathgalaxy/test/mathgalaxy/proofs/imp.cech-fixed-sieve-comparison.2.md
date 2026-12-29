# 自由预层的投射消解与加细相容性
`imp.cech-fixed-sieve-comparison` · 推出 · strong 边 · 根 `../`

`def.sieve` 筛 + `def.fibered-product` 纤维积 / 纤维余积 + `def.cech-complex` Čech 复形 + `prop.presheaf-free-projective` 可表自由阿贝尔预层投射 + `prop.hom-k-eq-hom-d` 以有界一侧的逐项内射或投射复形计算导出范畴的 Hom + `prop.ext-is-rhom` Ext 就是导出 Hom + `prop.cech-refinement-map` 加细映射诱导的 Čech 映射 + `ax.choice` 选择公理 → `prop.cech-fixed-sieve-comparison` 固定筛的上同调与 Čech 复形

$$\cdots \to \bigoplus_{i_{0}, i_{1}} \mathbb{Z}h_{X_{i_{0}} \times_{X} X_{i_{1}}} \to \bigoplus_{i_{0}} \mathbb{Z}h_{X_{i_{0}}} \to \mathbb{Z}R \to 0.$$
在对象 $V$ 处，它按 $g \in R(V)$ 分解成直和；对固定的 $g$，记 $S_{g} = \{(i, h) \mid f_{i} h = g\} \ne \emptyset$，该直和项是以 $S_{g}$ 为顶点的所有有序元组的增广链复形（$n$ 次的基是 $S_{g}^{n+1}$）。由 `ax.choice` 可为每个非空 $S_g$ 取一个顶点 $s_{0}$，「在最前面添上 $s_{0}$」是

> 续见 proofs/imp.cech-fixed-sieve-comparison.3.md
