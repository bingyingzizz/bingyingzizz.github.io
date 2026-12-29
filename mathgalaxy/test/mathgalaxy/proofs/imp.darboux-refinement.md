# Darboux 和的夹逼与加细单调性
`imp.darboux-refinement` · 推出 · strong 边 · 根 `../`

`def.darboux-sum` 上和与下和 + `def.riemann-sum` Riemann 和 + `def.partition` 分割 → `prop.darboux-refinement` Darboux 和的夹逼与加细单调性

每段的标记值介于下确界与上确界之间，乘段长求和得到夹逼。分割加细后，每个子段的下确界不小于原段的下确界，上确界不大于原段的上确界。各子段长度之和等于原段长度，故下和不减、上和不增。最后取公共加细 $T=P\cup Q$，得 $L(f,P)\le L(f,T)\le U(f,T)\le U(f,Q)$。
