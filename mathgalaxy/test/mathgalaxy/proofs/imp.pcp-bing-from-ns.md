# 逐层比较离散族与局部有限族
`imp.pcp-bing-from-ns` · 推出 · strong 边 · 根 `../`

`thm.nagata-smirnov` 局部有限基度量化定理 + `def.sigma-discrete-family` σ-离散族 + `def.sigma-locally-finite` 可数并的局部有限族 + `prop.metric-discrete-base` 度量空间的分层离散基 → `thm.bing-metrization` 离散基度量化定理

设 $X$ 有 $\sigma$-离散基。每个离散族都局部有限，故由 `thm.nagata-smirnov` 得 $X$ 可度量化。

反过来，若 $X$ 可度量化，取相容距离 $d$。由 `prop.metric-discrete-base` ，$(X,d)$ 有 $\sigma$-离散基。这也是 $X$ 原拓扑的基。
