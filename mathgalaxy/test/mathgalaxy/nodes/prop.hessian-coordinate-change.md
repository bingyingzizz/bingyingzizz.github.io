# Hessian 的坐标变换　`prop.hessian-coordinate-change`
Hessian 的坐标变换
layer 32 · 命题 · 多元微分 · 数学分析
[在星图里打开](../#n=prop.hessian-coordinate-change)　·　[节点索引](../index.md)

所属主题 · [Hessian 矩阵](./def.hessian.md)

设 $f$ 为开集上的 $C^2$ 实值函数，$x=\psi(u)$ 是局部 $C^2$ 微分同胚，$\psi(b)=a$，$P=D\psi(b)$。则
$$H_{f\circ\psi}(b)=P^{\mathsf T}H_f(a)P+\sum_i\partial_i f(a)\,H_{\psi_i}(b).$$
若 $Df(a)=0$，则两 Hessian 矩阵的正、负、零特征值个数分别相同。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./prop.hessian-coordinate-change.2.md)

refs: Caltech, DDG Lecture 13, Hessian invariants, https://courses.cms.caltech.edu/cs286c/slides/DDG_lecture_13.pdf；University of Toronto MAT237 lecture notes (2019), §2.5, Advanced Problem 12（一般 C² 复合的二阶链式公式；临界点的惯性指数不变由 Sylvester 惯性定律推出）, https://www.math.utoronto.ca/courses/mat237y1/20199/notes/Chapter2/S2.5.html

> 说明见 `notes/prop.hessian-coordinate-change.md`

引用：`prop.hessian-coordinate-change`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
