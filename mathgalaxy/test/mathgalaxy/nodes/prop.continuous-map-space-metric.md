# 紧源函数空间的一致距离　`prop.continuous-map-space-metric`
紧源函数空间的一致（伪）度量与完备性
layer 22 · 命题 · 紧生成空间与弱 Hausdorff · 拓扑学
[在星图里打开](../#n=prop.continuous-map-space-metric)　·　[节点索引](../index.md)

设 $S$ 为紧 Hausdorff 空间，$X$ 为度量或伪度量空间。$C(S,X)$ 的紧开拓扑由一致（伪）距离
$$d_\infty(f,g)=\sup_{s\in S}d(f(s),g(s))$$
诱导，空定义域时该上确界约定为零。若 $X$ 完备（每个 Cauchy 列至少有一个极限），则该函数空间也完备。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.continuous-map-space-metric.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./prop.continuous-map-space-metric.5.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 2.29, p. 53 (compact-open and uniform metric; completeness asserted, proved here)

## 说明
伪度量允许不同点距离为零，极限可能不唯一。度量情形下非退化性和极限唯一性均保留。

引用：`prop.continuous-map-space-metric`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
