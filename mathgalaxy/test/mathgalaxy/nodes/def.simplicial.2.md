# 单纯对象　`def.simplicial`　·　续页（第 2 页）
[在星图里打开](../#n=def.simplicial)　·　第 1 页 [nodes/def.simplicial.md](./def.simplicial.md)

## 陈述（续）
设 $\Delta$ 是 `def.simplex-category`，$\mathcal C$ 中的**单纯对象**是一个函子（即从单纯形范畴出发的反变函子）
$$X:\Delta^{\mathrm{op}}\longrightarrow\mathcal C.$$
写 $X_n=X([n])$。跳过第 $i$ 个点的保序单射 $\delta^i$ 与合并相邻两点的保序满射 $\sigma^i$ 分别给出面映射和退化映射
$$d_i=X(\delta^i):X_n\to X_{n-1},\qquad s_i=X(\sigma^i):X_n\to X_{n+1}.$$
前者要求 $n\ge1$，后者允许 $n=0$，两者均有 $0\le i\le n$。复合关系见 `prop.simplicial-identities`。

只保留保序单射的子范畴记 $\Delta_{\mathrm{inj}}$，只保留保序满射的子范畴记 $\Delta_{\mathrm{surj}}$。函子 $\Delta_{\mathrm{inj}}^{\mathrm{op}}\to\mathcal C$ 称为**半单纯对象**，函子 $\Delta\to\mathcal C$ 称为**余单纯对象**。

> 续见 [nodes/def.simplicial.3.md](./def.simplicial.3.md)
