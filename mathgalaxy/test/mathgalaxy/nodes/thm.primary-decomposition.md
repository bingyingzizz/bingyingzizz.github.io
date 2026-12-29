# 根子空间分解　`thm.primary-decomposition`
特征多项式分裂时的主分解
layer 32 · 定理 · 特征值与 Jordan 型 · 抽象代数
[在星图里打开](../#n=thm.primary-decomposition)　·　[节点索引](../index.md)

设 $T$ 是有限维 $K$ 空间上的算子，其特征多项式在底域分裂为 $\chi_T(x)=\prod_{i=1}^r(x-\lambda_i)^{m_i}$，其中 $\lambda_i\in K$ 两两不同，$m_i\ge1$。则
$$V=\bigoplus_{i=1}^r G_{\lambda_i},\qquad G_{\lambda_i}=\ker(T-\lambda_i I)^{m_i}.$$
各广义特征子空间 $G_{\lambda_i}$ 对 $T$ 不变，维数分别为 $m_i$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.primary-decomposition.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./thm.primary-decomposition.5.md)

refs: S. Axler, Linear Algebra Done Right, 4th ed., 8.19–8.23, 9.62 (complex case)；Hoffman and Kunze, Linear Algebra, 2nd ed., §§6.8, 7.3

## 说明
普通特征子空间只取一次核。主分解允许更高次核，所以不要求算子可对角化。

引用：`thm.primary-decomposition`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
