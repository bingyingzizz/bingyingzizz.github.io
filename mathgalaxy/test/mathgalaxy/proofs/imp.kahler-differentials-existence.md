# 自由模模去导子关系
`imp.kahler-differentials-existence` · 推出 · strong 边 · 根 `../`

`def.kahler-differentials` Kähler 微分模 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `def.quotient-module` 商模 → `prop.kahler-differentials-existence` Kähler 微分模的存在与构造

取 $A$ 上以 $a\in A$ 为指标的自由模 $F$，基向量为 $[a]$，取由 $[a+b]-[a]-[b]$、$[ab]-a[b]-b[a]$ 及 $[\varphi(r)]$（$r\in R$，此处 $\varphi:R\to A$ 是给定环同态）生成的子模 $N$。令商模 $\Omega=F/N$，$\mathrm da=[a]+N$。关系表明 $\mathrm d$ 是 $R$-导子。任意 $R$-导子 $D$ 由 `prop.free-module-standard-universal`唯一延为 $F\to M$ 的模同态，且消去 $N$，故唯一下降为 $\Omega\to M$。若另有一个万有对，分别以其导子应用双方的万有性所得两态射互为逆，因为两个复合与各自导子相容；所以同构唯一。
