# 指数映射　`def.exponential-map`　·　续页（第 2 页）
[在星图里打开](../#n=def.exponential-map)　·　第 1 页 [nodes/def.exponential-map.md](./def.exponential-map.md)

## 陈述（续）
设 $S$ 是光滑 $n$ 维黎曼流形，$p\in S$。对 $v\in T_pS$，记 $\gamma_v:I_v\to S$ 为满足 $\gamma_v(0)=p$、$\dot\gamma_v(0)=v$ 的极大测地线。**指数映射**取这条测地线在时刻一的端点：
$$\operatorname{Dom}(\exp_p)=\{v\in T_pS:1\in I_v\},\qquad \exp_p(v)=\gamma_v(1),\qquad \exp_p(0)=p.$$
在原点附近取指数映射的局部逆。选定切空间的标准正交基 $e_1,\ldots,e_n$，由  $\exp_p^{-1}(q)=\sum_i x^i e_i$ 得到的 $(x^1,\ldots,x^n)$ 称为**法坐标**。在二维曲面情形，把切平面上的直角坐标换成极坐标，就得到**测地极坐标**：
$$q=\exp_p(\rho\cos\theta\,e_1+\rho\sin\theta\,e_2),\qquad 0<\rho<\varepsilon,\quad 0<\theta<2\pi.$$
这里半径取得充分小，并删去中心和沿 $e_1$ 的射线的像。固定角度，径向坐标就是从中心沿该测地线量得的弧长。

> 续见 [nodes/def.exponential-map.3.md](./def.exponential-map.3.md)
