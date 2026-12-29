# 分别用移位锥和原锥证明满射与单射
`imp.quasi-iso-precompose-injective` · 推出 · strong 边 · 根 `../`

`lem.acyclic-to-injective-null` 零调源的零伦引理 + `def.mapping-cone` 映射锥 + `prop.homotopy-ideal` 零伦态射理想 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 → `prop.quasi-iso-precompose-injective` 内射目标的预合成双射

由 `prop.homotopy-ideal`，预合成在同伦类上良定义。令 $C=M(u)$ 为 `def.mapping-cone`。由 `prop.quasi-iso-cone-acyclic`，拟同构的锥零调，故 $C$ 和 $C[-1]$ 都零调。以下分量记号表示直和的分块态射。

**满射。** 给定 $g:A\to J$。在 $C[-1]^n=A^n\oplus B^{n-1}$ 上微分为 $(x,y)\mapsto(d_Ax,-ux-d_By)$。将 $g$ 与第一投影复合，由 `lem.acyclic-to-injective-null` 得 $(g,0)=dt+td$。写 $t=(a,b)$，比较两分量有 $d_J b=b d_B$ 与 $g=d_J a+a d_A-bu$。故 $F=-b:B\to J$ 是上链映射且 $Fu$ 与 $g$ 同伦。

> 续见 proofs/imp.quasi-iso-precompose-injective.2.md
