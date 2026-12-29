# 分别用移位锥和原锥证明满射与单射
`imp.quasi-iso-precompose-injective` · 推出 · strong 边 · 根 `../`

`lem.acyclic-to-injective-null` 零调源的零伦引理 + `def.mapping-cone` 映射锥 + `prop.homotopy-ideal` 零伦态射理想 + `prop.quasi-iso-cone-acyclic` 拟同构的锥判据 → `prop.quasi-iso-precompose-injective` 内射目标的预合成双射

**单射。** 若 $G:B\to J$ 满足 $Gu=d_Ja+ad_A$，则 $\Phi(x,y)=ax+Gy$ 定义上链映射 $C\to J$，因为 $d_Jax=Gux-ad_Ax$，正好与锥的微分匹配。再次用零伦引理，$\Phi$ 零伦。将其同伦限制在子复形 $B$ 上即得 $G$ 零伦，故预合成的核为零。
