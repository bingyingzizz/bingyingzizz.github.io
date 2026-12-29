# 反复乘二构造自由消解，再对剩余模取 Hom
`imp.ext-zmod-four` · 推出 · strong 边 · 根 `../`

`thm.ext-balanced` 扩展群的双边算法 + `def.resolution` 消解 + `def.zmodn` 剩余类环 → `prop.ext-zmod-four` 模四剩余类环上各次 Ext 均可非零

以自然商映射 $R\to k$ 增广，取复形
$$\cdots\xrightarrow{\;2\;}R\xrightarrow{\;2\;}R\xrightarrow{\;2\;}R\longrightarrow k\longrightarrow0.$$
乘二的核与像都等于 $\{0,2\}=2R$，亦即商映射的核，故这是一个自由消解。去掉增广项后施加 $\operatorname{Hom}_R(-,k)$。每一项由在 $1$ 处求值同构于 $k$，微分由预合成乘二映射给出，在 $k$ 上等于零。故各次上同调均为 $k$，由投射消解计算 Ext 即得。
