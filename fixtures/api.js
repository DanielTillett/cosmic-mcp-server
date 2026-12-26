import axios from 'axios';

delete process.env.COSMIC_EMAIL;
delete process.env.COSMIC_PASSWORD;
axios.defaults.adapter = async config => {
  if (config.params?.terms === 'INCOMPLETE') return { config, data: [20, [], null, []] };
  if (config.params?.terms === 'COSM476') return { data: [
    2, ['1', '2'], { AccessionNumber: ['other', 'match'] }, [['COSM4760'], ['COSM476']],
  ] };
  if (config.params?.terms === 'bad') return { data: [2, ['1'], null, []] };
  return { data: [1, ['1'], null, [['COSM123', 'EXAMPLE']]] };
};
