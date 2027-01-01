# 圆周 L² 的 Fourier 均方收敛与 Parseval 等式　`thm.fourier-parseval-l2-circle`　·　续页（第 2 页）
[在星图里打开](../#n=thm.fourier-parseval-l2-circle)　·　第 1 页 [nodes/thm.fourier-parseval-l2-circle.md](./thm.fourier-parseval-l2-circle.md)

## 陈述（续）
在圆周 $\mathbb T=\mathbb R/2\pi\mathbb Z$ 上取归一化 Lebesgue 测度 $dx/(2\pi)$。设 $f\in L^2(\mathbb T)$，内积对第一变元线性。令 $e_k(x)=e^{ikx}$，$k\in\mathbb Z$，Fourier 系数与部分和为

$$a_k=\langle f,e_k\rangle=\frac1{2\pi}\int_0^{2\pi}f(x)e^{-ikx}\,dx,\qquad S_Nf=\sum_{|k|\le N}a_ke_k.$$

圆周上的指数函数构成标准正交族，且该族完备。对每个 $f$，有

$$\lim_{N\to\infty}\|f-S_Nf\|_2=0,\qquad \|f\|_2^2=\sum_{k\in\mathbb Z}|a_k|^2.$$

右侧非负和是对 $|k|\le N$ 求和后令 $N\to\infty$ 的极限。

> 续见 [nodes/thm.fourier-parseval-l2-circle.3.md](./thm.fourier-parseval-l2-circle.3.md)
