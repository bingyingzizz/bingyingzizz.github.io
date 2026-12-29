# 与共轭四元数相乘
`imp.quaternion-inverse` · 推出 · strong 边 · 根 `../`

`def.quaternion-algebra` 广义四元数代数 → `prop.quaternion-inverse` 四元数的可逆判据

令 $r=vi+wj+zij$。三项两两反交换，且 $(ij)^2=-ab$，故 $r^2=av^2+bw^2-abz^2$。于是 $(u+r)(u-r)=(u-r)(u+r)=u^2-r^2=N(q)$。当范数非零时除以它就得到双侧逆。若范数为零且 $q$ 可逆，左乘其逆得到 $u-r=0$，由基的线性无关性得 $q=0$，矛盾。
