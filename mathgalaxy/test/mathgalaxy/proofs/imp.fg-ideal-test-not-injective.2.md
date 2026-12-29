# 用支集的示性序列生成理想，再逐坐标检验恒等映射
`imp.fg-ideal-test-not-injective` · 推出 · strong 边 · 根 `../`

`def.injective-module` 内射模 + `def.finitely-generated-ideal` 有限生成理想 + `def.field` 域 → `ex.fg-ideal-test-not-injective` 有限生成理想检验不足以判定内射

**不内射。** 若 $I$ 内射，恒等映射 $I\to I$ 可延拓为 $g:R\to I$。令 $x=g(1)\in I$，则对每个 $a\in I$ 有 $a=g(a)=ax$。取 $a$ 为只在第 $m$ 个坐标等于一、其余坐标为零的序列，比较第 $m$ 个坐标得 $x(m)=1$。这对每个 $m$ 都成立，与 $x$ 只有有限个非零坐标矛盾。∎
