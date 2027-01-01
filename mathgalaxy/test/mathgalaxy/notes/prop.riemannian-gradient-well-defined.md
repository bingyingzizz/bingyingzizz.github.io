# 黎曼梯度的存在唯一性与光滑性　`prop.riemannian-gradient-well-defined`　·　说明
根 `../`

**欧氏标准度量的特例。** 在 $U\subseteq\mathbb R^n$ 上取标准度量，$g_{ij}=\delta_{ij}$，逆矩阵也为单位矩阵。将其代入上述公式得到
$$\nabla_g f=\sum_{i=1}^n\frac{\partial f}{\partial x^i}\frac{\partial}{\partial x^i}.$$
在标准坐标下识别切空间与欧氏向量空间，恰得 `def.gradient` 的通常梯度。这一特例中的函数是光滑的；欧氏梯度的单点可微定义本身不要求这种全局光滑性。
