# 先在循环子群上取特征标，再延拓
`imp.character-cogenerator` · 推出 · strong 边 · 根 `../`

`prop.qz-divisible-injective` 有理数模整数群可除且内射 + `def.injective-module` 内射模 + `prop.zmod-is-ab` Z-模就是阿贝尔群 + `prop.projective-coproduct` 投射对象的余积投射 → `prop.character-cogenerator` 特征标分离点

按 `prop.zmod-is-ab` 把阿贝尔群看作整数模。由`prop.qz-divisible-injective`，$D$ 是内射整数模。若 $a$ 的阶为 $m>1$，将 $a$ 送到 $1/m+\mathbb Z$。若阶无限，则送到 $1/2+\mathbb Z$。两者都在 $\langle a\rangle$ 上给出非零特征标，沿子群包含延拓即可。每个 $a$ 的取值函数 $\chi\mapsto\chi(a)$ 对 $\chi$ 可加，故属于二次对偶。非零元素至少有一坐标非零，因此两个求值映射的核都为零。最后，$D^{A^\vee}$ 是一族内射对象的积，由 `prop.projective-coproduct` 的对偶结论可知它内射。
