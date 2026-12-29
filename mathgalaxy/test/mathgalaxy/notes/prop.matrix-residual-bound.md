# 线性方程组的相对误差界　`prop.matrix-residual-bound`　·　说明
根 `../`

小残差可能对应大误差。例如取 $A=\operatorname{diag}(1,t)$、$0<t<1$、$x=b=(1,0)^{\mathsf T}$、$y=(1,1)^{\mathsf T}$。在欧氏范数下，相对残差为 $t$，相对误差为 $1$，而 $\kappa_2(A)=1/t$，恰好达到上界。

计算残差本身也会舍入。取 $A=\left(\begin{smallmatrix}1&2^{-54}\\0&1\end{smallmatrix}\right)$、$y=b=(1,1)^{\mathsf T}$。若先把 $Ay$ 的各分量按最近值舍入到二进制双精度，再作减法，$1+2^{-54}$ 会舍入为 $1$，算得 $\widehat r=0$，但 $r=(-2^{-54},0)^{\mathsf T}$。
