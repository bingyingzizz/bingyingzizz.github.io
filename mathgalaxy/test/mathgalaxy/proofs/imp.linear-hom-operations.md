# 逐点验证线性，再分别固定复合的两个因子
`imp.linear-hom-operations` · 推出 · strong 边 · 根 `../`

`def.linear-map` 线性映射 + `def.vector-space` 向量空间 → `prop.linear-hom-operations` 线性映射的运算

取 $a,b,c\in K$ 和线性映射 $S,T:V\to W$，令 $L=aS+bT$。对 $x,y\in V$，
$$L(cx+y)=a(cS(x)+S(y))+b(cT(x)+T(y))=cL(x)+L(y).$$
这里用到标量乘法交换，故 $L$ 仍线性。零映射是加法单位元，$-T$ 是 $T$ 的加法逆元。所有向量空间公理逐点化为 $W$ 中的相应恒等式。

若 $F:U\to V$ 线性，则 $T(F(cu+v))=T(cF(u)+F(v))=cT(F(u))+T(F(v))$，故复合仍线性。固定 $F$ 时，按逐点运算有
$$(aS+bT)\circ F=a(S\circ F)+b(T\circ F).$$
固定 $T$ 时，对线性映射 $F,G:U\to V$，线性性给出
$$T((aF+bG)(u))=aT(F(u))+bT(G(u)).$$
这就是两个变量各自的线性。

> 同一域上的线性映射按逐点运算组成向量空间，复合对两个变量分别线性。
