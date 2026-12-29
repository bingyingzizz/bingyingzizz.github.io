# 在二次商代数上构造两个矩阵
`imp.quaternion-model` · 推出 · strong 边 · 根 `../`

`def.quaternion-algebra` 广义四元数代数 + `prop.polynomial-quotient-basis` 多项式商环的余式基 → `prop.quaternion-model` 四元数代数的构造与唯一性

若 $u,v,w,z\in F$ 且 $u1_2+vI+wJ+zIJ=0$，看第一行得 $u+vt=0$ 和 $b(w+zt)=0$。因 $b$ 在 $K$ 中可逆且 $1,t$ 在 $F$ 上线性无关，四个系数全为零。这就给出所需模型。任一模型中四个基元的乘法表都由上述关系决定，按顺序对应基元给出保乘法的线性同构，生成元的像也已唯一确定整张映射。

> 结论：$\operatorname{char}F\ne2$ 且 $a,b\ne0$ 时，满足 $i^2=a,\ j^2=b,\ ij=-ji$ 且以 $1,i,j,ij$ 为基的代数存在。两个这样的模型之间，保持 $i,j$ 的 $F$-代数同构唯一。
