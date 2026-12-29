# 特征值与特征向量　`def.eigenvalue`
特征值与特征向量
layer 10 · 定义 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=def.eigenvalue)　·　[节点索引](../index.md)

相关性质与结果 · [特征向量与不变直线](./prop.eigenline.md)

设 $T:V\to V$ 是域 $K$ 上的线性算子。若存在非零向量 $v$ 满足 $T(v)=\lambda v$，则称 $\lambda\in K$ 为 $T$ 的**特征值**，称这样的 $v$ 为属于 $\lambda$ 的**特征向量**。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./def.eigenvalue.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 3 页](./def.eigenvalue.3.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 5.5, 5.8；Hoffman and Kunze, Linear Algebra, 2nd ed., Ch. 6, §§6.2–6.4

## 说明
有限维情形的特征多项式判据见 `prop.char-poly-basic`。无限维时要区分单射和可逆。例如多项式空间上乘以 $x$ 的算子没有非零核，但常数 $1$ 不在像中。

引用：`def.eigenvalue`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
