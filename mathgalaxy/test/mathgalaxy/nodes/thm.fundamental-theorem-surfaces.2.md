# 曲面论基本定理　`thm.fundamental-theorem-surfaces`　·　续页（第 2 页）
[在星图里打开](../#n=thm.fundamental-theorem-surfaces)　·　第 1 页 [nodes/thm.fundamental-theorem-surfaces.md](./thm.fundamental-theorem-surfaces.md)

## 陈述（续）
设 $U\subseteq\mathbb R^2$ 是单连通开集，$g=(g_{ij})$、$h=(h_{ij})$ 是对称的 $C^2$ 矩阵场，且 $g$ 正定。记 $\nabla$ 为由 $g$ 的 Christoffel 记号确定的联络，$K_g$ 为其 Gauss 曲率。

存在 $C^3$ 浸入 $r:U\to\mathbb R^3$，使第一、第二基本形式的坐标矩阵分别为 $g,h$，当且仅当
$$K_g=\frac{\det h}{\det g},\qquad
(\nabla_i h)_{jk}=(\nabla_j h)_{ik}.$$
这里取 $r_i=\partial_i r$，法向固定为 $n=(r_1\times r_2)/\|r_1\times r_2\|$，故 $h_{ij}=\langle\partial_i r_j,n\rangle$。这样的参数化在相差一个保向刚体运动（旋转加平移）的意义下唯一。

> 续见 [nodes/thm.fundamental-theorem-surfaces.3.md](./thm.fundamental-theorem-surfaces.3.md)
