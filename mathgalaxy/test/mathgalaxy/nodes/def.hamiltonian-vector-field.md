# Hamilton 向量场　`def.hamiltonian-vector-field`
Hamilton 向量场：由函数生出流
layer 34 · 定义 · 辛流形与 Hamilton 力学 · 微分几何
[在星图里打开](../#n=def.hamiltonian-vector-field)　·　[节点索引](../index.md)

设 $(M, \omega)$ 是辛流形，$H \in C^{\infty}(M)$。若向量场 $X_H$ 满足

$$\iota_{X_{H}}\omega = +dH ,$$

则称 $X_{H}$ 为 $H$ 的 **Hamilton 向量场**（$\iota$ 是内乘，见 `def.interior-product`）。

## 为什么成立（入边，证明在 proofs/）
- [`def.symplectic-manifold`](../nodes/def.symplectic-manifold.md) 辛流形：用到了定义 辛流形　[proofs/dep.hvf-sm.md](../proofs/dep.hvf-sm.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.hamiltonian-vector-field.3.md)

refs: McDuff–Salamon, Introduction to Symplectic Topology, 3rd ed., §3.1, pp. 98–99

- …另有入边，续页见 [第 2 页](./def.hamiltonian-vector-field.2.md)

## 说明
存在唯一性、坐标方程和体积守恒见 `prop.hamilton-flow`。

引用：`def.hamiltonian-vector-field`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
