// İp modelleri için SVG path verileri

export const ROPE_MODELS = [
  {
    id: 'burgu',
    name: 'Burgu İp',
    description: 'Spiral bükümlü örgü ip',
    // Sol ip — iki bükülmüş şerit
    leftRope: {
      outer: 'M 100 82 C 92 55 108 40 100 15 C 92 -8 108 -20 100 -40',
      inner: 'M 100 82 C 108 55 92 40 100 15 C 108 -8 92 -20 100 -40',
      width: 5,
    },
    rightRope: {
      outer: 'M 200 82 C 192 55 208 40 200 15 C 192 -8 208 -20 200 -40',
      inner: 'M 200 82 C 208 55 192 40 200 15 C 208 -8 192 -20 200 -40',
      width: 5,
    },
    // Üst tutma kısmı — U şekli
    handle: 'M 100 -40 C 100 -80 200 -80 200 -40',
    handleWidth: 8,
  },
  {
    id: 'serit',
    name: 'Şerit İp',
    description: 'Düz yassı şerit',
    leftRope: {
      outer: 'M 95 82 L 95 -40',
      inner: 'M 105 82 L 105 -40',
      width: 10,
    },
    rightRope: {
      outer: 'M 195 82 L 195 -40',
      inner: 'M 205 82 L 205 -40',
      width: 10,
    },
    handle: 'M 100 -40 C 100 -75 200 -75 200 -40',
    handleWidth: 10,
  },
  {
    id: 'bukumlu',
    name: 'Bükümlü İp',
    description: 'Kalın bükümlü halat',
    leftRope: {
      outer: 'M 97 82 Q 90 60 97 40 Q 104 20 97 0 Q 90 -20 97 -40',
      inner: 'M 103 82 Q 110 60 103 40 Q 96 20 103 0 Q 110 -20 103 -40',
      width: 6,
    },
    rightRope: {
      outer: 'M 197 82 Q 190 60 197 40 Q 204 20 197 0 Q 190 -20 197 -40',
      inner: 'M 203 82 Q 210 60 203 40 Q 196 20 203 0 Q 210 -20 203 -40',
      width: 6,
    },
    handle: 'M 97 -40 Q 150 -90 203 -40',
    handleWidth: 7,
  },
];

export default ROPE_MODELS;
