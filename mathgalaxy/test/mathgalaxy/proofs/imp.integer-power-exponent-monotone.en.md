# imp.integer-power-exponent-monotone · implication · draft translation

def.power + prop.power-rules + prop.order-rules ⇒ prop.integer-power-exponent-monotone

Compare consecutive powers and reverse inequalities by reciprocation for a base below one

If $a>1$, positivity of nonnegative integer powers follows by induction, while negative integer powers are reciprocals of positive numbers and hence positive. Thus for every integer $n$, by the exponent laws in `prop.power-rules` and order compatibility in the ordered field,
$$a^{n+1}-a^n=a^n(a-1)>0.$$
Hence $n\mapsto a^n$ is strictly increasing on the integers. If $m<n$, repeated comparison gives $a^m<a^n$; conversely, if $a^m<a^n$, neither $m=n$ nor $m>n$ is possible, so $m<n$.

> continued in proofs/imp.integer-power-exponent-monotone.en.2.md
