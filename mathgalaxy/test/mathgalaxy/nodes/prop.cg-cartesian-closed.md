# 紧生成空间是笛卡尔闭的　`prop.cg-cartesian-closed`
紧生成空间是笛卡尔闭范畴
layer 18 · 定理 · 紧生成空间与弱 Hausdorff · 拓扑学
[在星图里打开](../#n=prop.cg-cartesian-closed)　·　[节点索引](../index.md)

对任意拓扑空间 $X,Y,Z$，有典范同胚
$$kC\bigl(k(X\times Y),kZ\bigr)\cong kC\bigl(kX,kC(kY,kZ)\bigr).$$
特别地，若 $X,Y,Z$ 紧生成，则紧生成空间范畴中的乘积为 $k(X\times Y)$，指数对象为 $kC(Y,Z)$，柯里化（currying）给出自然双射
$$C\bigl(k(X\times Y),Z\bigr)\cong C\bigl(X,C(Y,Z)\bigr).$$

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.cg-cartesian-closed.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 7 页](./prop.cg-cartesian-closed.7.md)

refs: B. Le Stum, An introduction to condensed mathematics (2025), Theorem 2.3.6, p. 53

## 说明
第二式是映射集合的双射；$C(Y,Z)$ 取紧开拓扑但未必紧生成，指数对象采用 $kC(Y,Z)$。指数伴随见 `cor.cg-exponential-adjoint`。

引用：`prop.cg-cartesian-closed`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
