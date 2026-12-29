# 用自由消解计算 Ext 再翻译成函数
`imp.bar-compute` · 推出 · strong 边 · 根 `../`

`def.bar-resolution` 标准消解 + `prop.bar-resolution-exact` 标准消解的正合性 + `prop.invariants-evaluation` 不变量函子的表示 + `thm.ext-balanced` 扩展群的双边算法 → `prop.group-cohom-compute` 用标准消解计算群上同调

**第四步。** 由微分公式
$$d_{n+1}[1|g_{1}|\cdots|g_{n+1}] = g_{1}[1|g_{2}|\cdots|g_{n+1}] + \sum_{i=1}^{n} (-1)^{i} [1|\cdots|g_{i}g_{i+1}|\cdots] + (-1)^{n+1} [1|g_{1}|\cdots|g_{n}].$$
对它取 $\varphi$ 即得
$$(\delta c)(g_{1}, \ldots, g_{n+1}) = g_{1} c(g_{2}, \ldots, g_{n+1}) + \sum_{i=1}^{n} (-1)^{i} c(\ldots, g_{i}g_{i+1}, \ldots) + (-1)^{n+1} c(g_{1}, \ldots, g_{n}).$$
故 $H^{n}(G, M) \cong H^{n}(C^{\bullet}(G, M))$，且对 $M$ 自然。$\blacksquare$

> 用平凡左模的标准自由消解计算 Ext，将群环线性同态识别为群元素上的函数。
