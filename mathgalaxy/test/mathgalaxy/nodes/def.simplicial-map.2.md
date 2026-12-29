# 单纯映射　`def.simplicial-map`　·　续页（第 2 页）
[在星图里打开](../#n=def.simplicial-map)　·　第 1 页 [nodes/def.simplicial-map.md](./def.simplicial-map.md)

## 陈述（续）
设 $K, L$ 是单纯复形。映射 $f : V(K) \to V(L)$ 叫**单纯映射**（simplicial map），如果

$$\sigma \in K \ \implies \ f(\sigma) \in L.$$

（$f$ 不要求在每条单纯形上单射；$f(\sigma)$ 可以比 $\sigma$ 低维。）单纯映射在几何实现上由「线性延拓」唯一确定：

$$|f|\left(\sum_{v} t_{v} v\right) := \sum_{v} t_{v} f(v),$$

这里同一目标顶点的系数取其原像上所有坐标之和。

> 续见 [nodes/def.simplicial-map.3.md](./def.simplicial-map.3.md)
