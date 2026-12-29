# 利用有限支撑逐项延拓交织映射
`imp.direct-sum-representation-universal` · 推出 · strong 边 · 根 `../`

`def.direct-sum-representation` 表示的直和 + `def.representation-morphism` 表示同态 → `prop.direct-sum-representation-universal` 直和表示的泛性质

各分量嵌入都交织，因为作用逐分量计算。每个向量 $v=(v_i)$ 都等于有限和 $\sum_i\iota_i(v_i)$，所以线性映射若满足指定限制，只能取
$$f(v)=\sum_i f_i(v_i).$$
这个和只有有限项非零。对两个向量取支撑的并，即可在同一个有限指标集内逐项使用线性，故 $f$ 线性。对任一代数元素或群元素 $a$，
$$f(av)=\sum_i f_i(av_i)=\sum_i a f_i(v_i)=a f(v).$$
因此 $f$ 交织，且代入 $\iota_i(v_i)$ 就得到 $f_i(v_i)$。若 $I$ 为空，上述空和给出从零表示出发的唯一映射。
