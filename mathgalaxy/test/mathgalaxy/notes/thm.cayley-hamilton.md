# Cayley–Hamilton 定理　`thm.cayley-hamilton`　·　说明
根 `../`

先在 $K[x]$ 中求出 $\chi_T(x)=\sum_k c_kx^k$，再按 $\sum_k c_kT^k$ 求值。不能直接在行列式的每一项中把标量变量换成矩阵。由于 $\chi_T$ 零化 $T$，让 $x$ 作用为 $T$ 得到的 $K[x]$-模结构可降到 $K[x]/(\chi_T)$ 上。若 $A$ 可逆，则 $c_0\ne0$，把 $\chi_A(A)=0$ 乘以 $A^{-1}$ 得 $A^{-1}=-c_0^{-1}\sum_{k=1}^n c_kA^{k-1}$。
