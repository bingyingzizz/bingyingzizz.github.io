# 离散时函数空间是积　`prop.compact-open-discrete`
离散 $X$ 时 $C(X,Y) \cong Y^{X}$
layer 11 · 命题 · 紧生成空间与弱 Hausdorff · 拓扑学
[在星图里打开](../#n=prop.compact-open-discrete)　·　[节点索引](../index.md)

若 $X$ 是**离散空间**（每个子集都开），则 $C(X, Y) \cong Y^{X}$（右边取**积拓扑**）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.compact-open-discrete.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./prop.compact-open-discrete.4.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Exercise 2.28, p. 52

## 说明
离散拓扑下的紧子集都是有限集，所以只需同时限制有限多个点的取值。对一般源，逐点收敛拓扑可能严格更粗。例如在 $[0,1]$ 上，$f_n(x)=\max(0,1-n|x-1/n|)$ 逐点趋于零，却始终不属于把整个区间映入 $(-1/2,1/2)$ 的零函数邻域。

引用：`prop.compact-open-discrete`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
