# Lie 群可平行化　`prop.lie-group-parallelizable`
每个 Lie 群都有左不变整体标架
layer 42 · 命题 · Lie 群 · 微分几何
[在星图里打开](../#n=prop.lie-group-parallelizable)　·　[节点索引](../index.md)

所属主题 · [可平行化流形](./def.parallelizable-manifold.md)

设 $G$ 是 $n$ 维 Lie 群，$e$ 为单位元。任取 $T_eG$ 的一组基 $v_1,\ldots,v_n$，其左不变延拓
$$X_j(g)=\mathrm d(L_g)_e(v_j)\qquad(1\le j\le n)$$
构成 $TG$ 的整体光滑标架。因此 $G$ 可平行化。零维时空标架也成立。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.lie-group-parallelizable.2.md)

refs: J. M. Lee, Introduction to Smooth Manifolds, 2nd ed., Ch. 8, pp. 177–179, 192 (frames and parallelizability); Ch. 10 (vector bundles)

## 说明
不要求紧致、连通或交换。可定向是可平行化的推论，见 `prop.parallelizable-criterion`。Lie 群的左不变定向还有直接由左不变顶次形式构造的证明，见 `prop.lie-group-orientable`，两者提供的结论不同。

引用：`prop.lie-group-parallelizable`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
