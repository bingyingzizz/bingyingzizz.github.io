# 先判定矩阵块的大小，再解范数方程
`imp.quaternion-splitting-criteria` · 推出 · strong 边 · 根 `../`

`prop.quaternion-inverse` 四元数的可逆判据 + `prop.quaternion-central-simple` 四元数代数是中心单代数 + `cor.central-simple-wedderburn` 中心单代数的矩阵形式 → `thm.quaternion-splitting-criteria` 四元数代数分裂的判据

**从零范数元求解。** 若 $a=s^2$，直接取 $(x,y)=(1/s,0)$。以下设 $a$ 非平方。设 $q=u+vi+wj+zij\ne0$ 且 $N(q)=0$，则
$$u^2-av^2=b(w^2-az^2).$$
右边的括号非零，否则由 $a$ 非平方依次得 $w=z=0$ 和 $u=v=0$。在交换子代数 $F+Fi$ 中用 $w-zi$ 有理化分母，写
$$r+si=\frac{u+vi}{w+zi}.$$
因 $(-i)^2=a$，将 $i$ 换成 $-i$ 保持加法和乘法。将上式与替换后的等式相乘，得 $r^2-as^2=b$。若 $r\ne0$，取 $x=s/r,\ y=1/r$ 即可。若 $r=0$，则 $b=-as^2$ 且 $s\ne0$。只需解 

> 续见 proofs/imp.quaternion-splitting-criteria.3.md
