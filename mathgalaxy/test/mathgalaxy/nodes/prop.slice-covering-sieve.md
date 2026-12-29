# 切片里的覆盖筛　`prop.slice-covering-sieve`
切片范畴里如何识别覆盖筛
layer 22 · 命题 · 拓扑斯 · 范畴论
[在星图里打开](../#n=prop.slice-covering-sieve)　·　[节点索引](../index.md)

所属主题 · [筛](./def.sieve.md)

设 $\mathcal C$ 为景，$T$ 是预层，$j_T:\mathcal C/T\to\mathcal C$ 忘掉截面。给切片赋诱导拓扑。对 $s\in T(X)$，$(X,s)$ 上的筛 $R$ 覆盖当且仅当由其底层箭头组成的筛 $j_{T!}R$ 覆盖 $X$。

## 它能推出什么 / 谁在用它
- ⇒ [`prop.slice-topos`](../nodes/prop.slice-topos.md) 切片拓扑斯

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.slice-covering-sieve.2.md)

refs: Bernard Le Stum, An introduction to condensed mathematics (2025), Exercise 3.62

## 说明
对任意 $f:Y\to X$，其以 $(X,s)$ 为终点的提升有唯一可能的起点 $(Y,T(f)s)$。此处取底层箭头之所以仍给出筛，关键在这种唯一性。

引用：`prop.slice-covering-sieve`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
