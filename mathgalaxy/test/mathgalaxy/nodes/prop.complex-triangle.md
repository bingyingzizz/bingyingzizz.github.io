# 模长的三角不等式　`prop.complex-triangle`
模长的三角不等式（含等号条件）
layer 25 · 命题 · 复变函数基础 · 复变函数
[在星图里打开](../#n=prop.complex-triangle)　·　[节点索引](../index.md)

若 $z_1,\ldots,z_n\in\mathbb C$，则
$$\left|\sum_{k=1}^n z_k\right|\le\sum_{k=1}^n|z_k|.$$
等号成立当且仅当存在 $|u|=1$ 和非负实数 $t_1,\ldots,t_n$，使每个 $z_k=t_k u$。特别地，所有项为零时也取等号。

## 为什么成立（入边，证明在 proofs/）
- [`prop.complex-field`](../nodes/prop.complex-field.md) 复数域与模的乘法性：将和旋转到非负实轴上　[proofs/imp.complex-triangle.md](../proofs/imp.complex-triangle.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./prop.complex-triangle.3.md)

refs: Ahlfors, Complex Analysis, 3rd ed., Ch. 1, §1, The Algebra of Complex Numbers

- …另有入边，续页见 [第 2 页](./prop.complex-triangle.2.md)

## 说明
几何上，非零的各项必须指向同一个方向。落在同一条直线上仍然可能互相抵消，例如 $1$ 和 $-1$。

引用：`prop.complex-triangle`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
