# Pro-对象　`def.pro-object`　·　续页（第 2 页）
[在星图里打开](../#n=def.pro-object)　·　第 1 页 [nodes/def.pro-object.md](./def.pro-object.md)

## 陈述（续）
局部小范畴 $\mathcal{C}$ 的一个 **Pro-对象**「$\varprojlim_{i \in I} X_{i}$」是一个**余滤过图** $(X_{i})_{i \in I}$（指标范畴小且余滤过，见 `def.cofiltered-category`；等价地，$I^{\mathrm{op}}$ 上取值于 $\mathcal C^{\mathrm{op}}$ 的滤过图）。它们组成局部小范畴 $\operatorname{Pro}(\mathcal{C})$，其 Hom 为

$$\operatorname{Hom}_{\operatorname{Pro}(\mathcal{C})}\Bigl(\text{“}\varprojlim_{i \in I} X_{i}\text{”},\ \text{“}\varprojlim_{j \in J} Y_{j}\text{”}\Bigr) \;=\; \varprojlim_{j \in J}\ \varinjlim_{i \in I^{\mathrm{op}}}\ \operatorname{Hom}_{\mathcal{C}}(X_{i}, Y_{j}).$$
源端用预合成，沿 $I^{\mathrm{op}}$ 取滤过余极限；目标端用后合成，沿 $J$ 取极限。这是 **Ind-对象**的对偶：把 $\mathcal{C}$ 换成 $\mathcal{C}^{\mathrm{op}}$，滤过就变成余滤过，形式余极限就变成形式极限。

> 续见 [nodes/def.pro-object.3.md](./def.pro-object.3.md)
