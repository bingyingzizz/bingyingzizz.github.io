# 逐一检验导出映射与三处正合
`imp.derived-couple-exact` · 推出 · strong 边 · 根 `../`

`def.exact-couple` 正合偶 → `prop.derived-couple-exact` 导出偶的正合性

**导出偶的三处正合。**
- $\ker j^{\prime}=\operatorname{im}i^{\prime}$：$j^{\prime}(i(iy))=[j(iy)]=0$。反之设 $j^{\prime}(ix)=0$，即 $j(x)=jk(e)$；则 $x-k(e)\in\ker j=\operatorname{im}i$，写 $x=k(e)+i(y)$，由 $ik=0$ 得 $i(x)=i^2(y)\in\operatorname{im}i^{\prime}$。
- $\ker k^{\prime}=\operatorname{im}j^{\prime}$：$k^{\prime}j^{\prime}(ix)=kj(x)=0$。反之 $k(e)=0$ 时 $e\in\ker k=\operatorname{im}j$，写 $e=j(x)$，则 $[e]=j^{\prime}(ix)$。
- $\ker i^{\prime}=\operatorname{im}k^{\prime}$：$i^{\prime}k^{\prime}[e]=ik(e)=0$。反之设 $ix\in D^{\prime}$ 且 $i(ix)=0$，则 $ix\in\ker i=\operatorname{im}k$，写 $ix=k(e)$；于是 $d(e)=j(ix)=0$，故 $k^{\prime}[e]=ix$。

因此可以**无穷递推**：$E_1:=E$、$E_{r+1}:=H(E_r,d_r)$。

> 续见 proofs/imp.derived-couple-exact.3.md
