# 从顺序主子式逐阶配方
`imp.sylvester` · 推出 · strong 边 · 根 `../`

`prop.positive-spectrum` 正定与半正定的谱判据 + `prop.char-poly-splits` 复特征多项式的分解与根的和、积 + `prop.det-invertible` 行列式非零与可逆性 + `thm.det-exists-unique` 行列式的存在唯一性 + `prop.det-laplace` Laplace 展开 → `thm.sylvester-criterion` Sylvester 判据

反之设所有 $D_k>0$。首阶块的唯一元素是 $D_1>0$。设前 $k-1$ 阶块 $B$ 已正定，则 $\det B=D_{k-1}>0$，由行列式可逆判据知 $B$ 可逆，可令 $u=B^{-1}b$，其中
$$A_k=\begin{pmatrix}B&b\\b^{\dagger}&a\end{pmatrix}.$$
从末列减去前面各列按 $u$ 作的线性组合，由行列式对列的多重线性和交错性，其值不变。沿末列作 Laplace 展开得 $D_k=D_{k-1}(a-b^{\dagger}u)$。于是 $d=a-b^{\dagger}u>0$。用 $Bu=b$ 和 $B^{\dagger}=B$ 展开，有


> 续见 proofs/imp.sylvester.3.md
