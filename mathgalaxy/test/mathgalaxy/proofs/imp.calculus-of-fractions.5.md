# 右分式演算的三条条件 $\implies$ 单屋顶分式给出局部化
`imp.calculus-of-fractions` · 推出 · strong 边 · 根 `../`

`def.localization` 范畴的局部化 + `def.right-calculus-of-fractions` 右分式演算 → `prop.calculus-of-fractions` 分式演算下的局部化

两个等价分式有公共的加细分式，故复合在类上良定义。

**单位与结合。** $(1_Y,1_Y)$ 用方块 $(A,1,f)$，$(1_X,1_X)$ 用方块 $(A,s,1_A)$，即知它们是单位。结合律：设第三个分式 $(u,h):Z\leftarrow D\to V$。取 $(C,m,f')$ 为前两者的方块（$fm=tf'$），再取 $e:E\to C$（$e\in W$）与 $k:E\to D$ 使 $gf'e=uk$；则左括法为 $[sme,hk]$。另一边取 $p:F\to B$（$p\in W$）与 $g':F\to D$ 使 $gp=ug'$，则后两者复合为 $(tp,hg')$；Ore 条件给出 $q:G\to E$（$q\in W$）与 $l:G\to F$ 使 $f'eq=pl$。于是 $(G,meq,l)$ 是第一个分式与 $(tp,hg')$ 的可容许方块，右括法为 $[smeq,hg'l]$。又 $ukq=gf'eq=gpl=ug'l$，消去得 $z\in W$ 使 $kqz=g'lz$。两种括法都等价于 $(smeqz,hkqz)$。

> 续见 proofs/imp.calculus-of-fractions.6.md
