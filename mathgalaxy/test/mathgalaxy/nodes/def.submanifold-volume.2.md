# 诱导体积　`def.submanifold-volume`　·　续页（第 2 页）
[在星图里打开](../#n=def.submanifold-volume)　·　第 1 页 [nodes/def.submanifold-volume.md](./def.submanifold-volume.md)

## 陈述（续）
设 $i:N^k\to(M^n,g)$ 是光滑浸入，$k\le n$。**诱导度量**是
$$g_N=i^*g,\qquad (g_N)_p(u,v)=g_{i(p)}(\mathrm di_pu,\mathrm di_pv).$$
微分单射保证它正定，因而是 $N$ 上的黎曼度量。由 `def.volume-density`，任一坐标卡上 $N$ 的体积密度为
$$\mathrm d\mu_N=\sqrt{\det(g_{ab})}\,|\mathrm dx^1\cdots\mathrm dx^k|,\qquad g_{ab}=g(\mathrm di(\partial_a),\mathrm di(\partial_b)).$$
$N$ 的 $k$ 维体积为 $\mu_N(N)$，按参数流形计量；浸入自交时不能直接等同于像集的体积。选定 $N$ 的定向后，正维时在定向符号 $\varepsilon$ 的卡上
$$\mathrm dV_N=\varepsilon\sqrt{\det(g_{ab})}\,\mathrm dx^1\wedge\cdots\wedge\mathrm dx^k.$$
零维时按各点定向符号定义体积形式、密度为计数测度。

> 续见 [nodes/def.submanifold-volume.3.md](./def.submanifold-volume.3.md)
