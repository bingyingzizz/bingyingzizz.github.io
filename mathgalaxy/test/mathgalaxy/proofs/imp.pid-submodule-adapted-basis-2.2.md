# 取极大的像理想，逐步分裂秩一因子
`imp.pid-submodule-adapted-basis-2` · 推出 · strong 边 · 根 `../`

`prop.pid-iff-bezout-accp` PID 的 Bézout 与主理想升链刻画 + `def.pid` 主理想整环 → `thm.pid-submodule-adapted-basis` 主理想整环上子模的适配基

为给 $H$ 取基，将 $f$ 的系数行依次作可逆列变换。对不全为零的两个系数 $a,b$，令 $(a,b)=(d)$，写 $a=da_0,b=db_0$ 且 $ua_0+vb_0=1$。行向量 $(a,b)$ 右乘
$$\begin{pmatrix}u&-b_0\\v&a_0\end{pmatrix}$$
得 $(d,0)$，矩阵行列式为 $1$。跳过全零对，反复化简。因 $f(z)=1$，最后的非零系数为单位，可归一为 $1$。故 $H$ 自由且秩为 $n-1$。

在 $H$ 中对 $L\cap H$ 用归纳假设。对所得基的每个坐标泛函 $g$，令 $g(z)=0$ 将它延拓到 $R^n$。此时 $(f+g)(y)=c$，故极大性给出 $(f+g)(L)=(c)$。于是 $L\cap H$ 中每个元素的每个坐标都是 $c$ 的倍数，特别是各适配系数都被 $c$ 整除。把 $z$ 与系数 $c$ 添在首位，即得所需基及整除链。∎
