# Goursat 三角形引理　`lem.goursat-triangle`
三角形上的积分为零（Goursat）
layer 33 · 引理 · Cauchy 理论 · 复变函数
[在星图里打开](../#n=lem.goursat-triangle)　·　[节点索引](../index.md)

证明只使用复可微性，无需事先假设导数连续。

设 $T$ 是闭三角形，$f$ 在包含 $T$ 的某个开集上全纯。则

$$\int_{\partial T} f(z)\,\mathrm{d}z = 0.$$

## 它能推出什么 / 谁在用它
- ⇒ [`thm.cauchy-goursat`](../nodes/thm.cauchy-goursat.md) Cauchy–Goursat 积分定理
- ⇒ [`thm.morera`](../nodes/thm.morera.md) Morera 定理

- …另有出边，续页见 [第 4 页](./lem.goursat-triangle.4.md)

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.goursat-triangle.2.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§7.2；Ahlfors, Complex Analysis, Ch. 4 · Complex Integration

## 说明
闭三角形包括它的三条边。全纯性要求函数在边界各点的某个开邻域内也复可微。

引用：`lem.goursat-triangle`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
