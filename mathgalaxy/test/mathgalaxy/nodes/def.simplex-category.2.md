# 单纯形范畴　`def.simplex-category`　·　续页（第 2 页）
[在星图里打开](../#n=def.simplex-category)　·　第 1 页 [nodes/def.simplex-category.md](./def.simplex-category.md)

## 陈述（续）
**单纯形范畴** $\Delta$ 的对象是非空有限序数

$$[n] := n + 1 := \{\, 0, 1, \ldots, n \,\} \qquad (n \in \mathbb{N}),$$

态射是**保序映射** $[m] \to [n]$，即 $x\le y$ 时 $f(x)\le f(y)$ 的映射。其中有两类基本的态射：

- **面映射**（$n\ge 1$） $\delta^{i} : [n-1] \to [n]$：跳过 $i$（$i = 0, \ldots, n$），不取 $i$ 的保序单射；
- **退化映射** $\sigma^{i} : [n+1] \to [n]$：把 $i$ 与 $i+1$ 送到同一点（$i = 0, \ldots, n$），保序满射。

每个态射都是有限多个面映射与退化映射的复合，见 `prop.simplex-factorization`。

> 续见 [nodes/def.simplex-category.3.md](./def.simplex-category.3.md)
