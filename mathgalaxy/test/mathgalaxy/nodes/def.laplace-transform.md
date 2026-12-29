# Laplace 变换　`def.laplace-transform`
单边 Laplace 变换（Laplace transform）
layer 28 · 定义 · 数论函数与素数分布 · 数论+数学分析
[在星图里打开](../#n=def.laplace-transform)　·　[节点索引](../index.md)

设 $f:[0,\infty)\to\mathbb C$ 局部可积，即在每个 $[0,T]$ 上 Lebesgue 可积。对使下列极限存在且有限的 $z\in\mathbb C$，定义

$$(\mathcal L f)(z)=\lim_{T\to\infty}\int_0^T f(t)e^{-zt}\,\mathrm{d}t.$$

这个以收敛点为定义域的函数叫作 $f$ 的**单边 Laplace 变换**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.laplace-transform.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.laplace-transform.3.md)

refs: H. Miller & J. Orloff, MIT 18.031, The Laplace Transform, §2, p. 2, (1)（这里限于普通函数）

## 说明
解析延拓可以给原积分发散的点赋值。要从延拓值反推积分收敛，还需要额外条件，见 `lem.newman-tauberian`。

引用：`def.laplace-transform`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
